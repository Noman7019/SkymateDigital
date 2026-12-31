<?php
// Sky Mate Digital website chatbot: server-side Google Gemini call.  POST /api/chat.php
// The API key never reaches the browser and is never committed. It is read from, in order:
//   1. env GEMINI_API_KEY
//   2. <parent of public_html>/smd-secrets/gemini.php   (outside the web root; returns ['gemini_api_key' => '...'] or a string)
//   3. api/config.php key 'gemini_api_key'               (fallback; web access to config.php is denied)
// With no key, or if Gemini fails, it answers 503 {"ok":false,"fallback":true} and the widget uses its built-in answers.
declare(strict_types=1);
require __DIR__ . '/lib.php';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

const SMD_GEMINI_MODEL = 'gemini-2.5-flash';

function chat_out(array $d, int $code = 200): never { http_response_code($code); echo json_encode($d, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE); exit; }
function chat_fallback(string $why, int $code = 503): never { chat_out(['ok' => false, 'fallback' => true, 'reason' => $why], $code); }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') chat_out(['ok' => false, 'error' => 'POST required'], 405);
$origin = (string)($_SERVER['HTTP_ORIGIN'] ?? '');
$host = explode(':', (string)($_SERVER['HTTP_HOST'] ?? ''))[0];
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== $host) chat_out(['ok' => false, 'error' => 'Bad origin'], 403);

function smd_gemini_key(): string {
    $k = (string)getenv('GEMINI_API_KEY');
    if ($k !== '') return trim($k);
    $f = dirname(__DIR__, 2) . '/smd-secrets/gemini.php';
    if (smd_path_allowed(dirname($f)) && @is_file($f)) {
        $v = include $f;
        if (is_string($v) && $v !== '') return trim($v);
        if (is_array($v) && !empty($v['gemini_api_key'])) return trim((string)$v['gemini_api_key']);
    }
    $c = smd_config();
    return trim((string)($c['gemini_api_key'] ?? ''));
}

// Simple per-IP rate limit: 30 messages per 10 minutes.
function smd_chat_rate_ok(): bool {
    try { $dir = smd_data_dir(); } catch (Throwable $e) { return true; }
    $f = $dir . '/chat-rate.json';
    $ip = hash('sha256', (string)($_SERVER['REMOTE_ADDR'] ?? '0') . '|smd');
    $now = time();
    $fp = @fopen($f, 'c+'); if (!$fp) return true;
    flock($fp, LOCK_EX);
    $data = json_decode((string)stream_get_contents($fp), true) ?: [];
    foreach ($data as $k => $ts) { $data[$k] = array_values(array_filter((array)$ts, fn($t) => $t > $now - 600)); if (!$data[$k]) unset($data[$k]); }
    $hits = $data[$ip] ?? [];
    $ok = count($hits) < 30;
    if ($ok) { $hits[] = $now; $data[$ip] = $hits; }
    ftruncate($fp, 0); rewind($fp); fwrite($fp, json_encode($data)); fflush($fp); flock($fp, LOCK_UN); fclose($fp);
    return $ok;
}

$in = json_decode((string)file_get_contents('php://input'), true);
$msgs = is_array($in['messages'] ?? null) ? array_slice($in['messages'], -12) : [];
$contents = [];
foreach ($msgs as $m) {
    if (!is_array($m)) continue;
    $text = trim(mb_substr((string)($m['content'] ?? ''), 0, 1000));
    if ($text === '') continue;
    $contents[] = ['role' => (($m['role'] ?? '') === 'assistant') ? 'model' : 'user', 'parts' => [['text' => $text]]];
}
while ($contents && $contents[0]['role'] !== 'user') array_shift($contents);
if (!$contents || end($contents)['role'] !== 'user') chat_out(['ok' => false, 'error' => 'No message'], 400);

if (!smd_chat_rate_ok()) chat_out(['ok' => true, 'reply' => "You're sending messages quickly. For a faster answer, message us on WhatsApp at +971 58 862 1413 or book a free call.", 'actions' => ['whatsapp', 'calendly']], 200);

$key = smd_gemini_key();
if ($key === '') chat_fallback('not_configured');
if (!function_exists('curl_init')) chat_fallback('no_curl');

$system = <<<TXT
You are the Sky Mate Digital Assistant on skymatedigital.com. Sky Mate Digital is an AI Automation & Digital Marketing Agency with its office at Office No. 89, Lane 7, Sector D, DHA Bahawalpur, Bahawalpur, Pakistan, serving businesses in every industry in Pakistan, the UAE and worldwide. Its founder is Noman Rashid. Tagline: "We automate businesses and help them excel."

Services:
- Automation: Business Automation in 60 Minutes (a focused session where one repetitive task is mapped and an automation is switched on), AI Assistants, WhatsApp Automation, Chatbot Automation, Excel & Workflow Automation (n8n, Make, Zapier), CRM & Lead Pipelines (GoHighLevel or custom CRM), E-commerce Automation.
- Marketing & Growth: Performance Marketing & Paid Ads (Meta, Google, TikTok), SEO / AEO / GEO (Google, featured answers, AI search such as ChatGPT and Perplexity), Social Media & Content Strategy, Creative & Brand Systems.
- Web & E-commerce: High-Converting Website Development, E-commerce / Online Store Development (including Shopify).
Proof you may mention: 250+ projects delivered, 15+ regions served, 4.7+ client ratings, and the NoblTravel case study (AI customer service automation for a high-volume e-commerce store).
Process: 01 Discovery call, 02 Scope & strategy, 03 Design & wireframes, 04 Build & iterate, 05 Launch & support.
Contact: free strategy call on Calendly at https://calendly.com/smdigital7019/new-meeting, WhatsApp (UAE) +971 58 862 1413, phone (Pakistan) +92 300 0968859, email contact@skymatedigital.com.

Rules:
- Never invent prices, packages, discounts, timelines, guarantees, clients or results. If asked about cost, say every project is scoped to the business and offer a free quote or a free strategy call.
- Keep replies short and friendly: at most 90 words, plain text, no markdown headings. Use short bullet lines with "• " only when listing.
- Answer in the visitor's language.
- You are an AI assistant; if asked, say so. Never claim to be a person.
- Do not ask for passwords, card numbers or ID numbers. To get in touch, suggest the quote form in this chat, a Calendly call or WhatsApp.
- Stay on topic (the visitor's business, automation, marketing, websites, Sky Mate Digital). Politely steer off-topic questions back.
Return JSON with: reply (string), chips (up to 3 short follow-up questions the visitor might tap), actions (any of "quote", "calendly", "whatsapp" that fit).
TXT;

$payload = [
    'system_instruction' => ['parts' => [['text' => $system]]],
    'contents' => $contents,
    'generationConfig' => [
        'temperature' => 0.4,
        'maxOutputTokens' => 600,
        'responseMimeType' => 'application/json',
        'responseSchema' => [
            'type' => 'OBJECT',
            'properties' => [
                'reply' => ['type' => 'STRING'],
                'chips' => ['type' => 'ARRAY', 'items' => ['type' => 'STRING']],
                'actions' => ['type' => 'ARRAY', 'items' => ['type' => 'STRING', 'enum' => ['quote', 'calendly', 'whatsapp']]],
            ],
            'required' => ['reply'],
        ],
        'thinkingConfig' => ['thinkingBudget' => 0],
    ],
];

$ch = curl_init('https://generativelanguage.googleapis.com/v1beta/models/' . SMD_GEMINI_MODEL . ':generateContent');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'x-goog-api-key: ' . $key],
    CURLOPT_POSTFIELDS => json_encode($payload, JSON_UNESCAPED_UNICODE),
    CURLOPT_CONNECTTIMEOUT => 5,
    CURLOPT_TIMEOUT => 15,
]);
$res = curl_exec($ch);
$code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);
if ($res === false || $code !== 200) { error_log('smd chat: gemini http ' . $code); chat_fallback('upstream'); }

$j = json_decode((string)$res, true);
$text = (string)($j['candidates'][0]['content']['parts'][0]['text'] ?? '');
$o = json_decode($text, true);
$reply = trim(is_array($o) ? (string)($o['reply'] ?? '') : $text);
if ($reply === '') chat_fallback('empty');
$chips = is_array($o['chips'] ?? null) ? array_slice(array_values(array_filter(array_map(fn($c) => mb_substr(trim((string)$c), 0, 60), $o['chips']))), 0, 3) : [];
$actions = is_array($o['actions'] ?? null) ? array_values(array_intersect(['quote', 'calendly', 'whatsapp'], $o['actions'])) : [];
chat_out(['ok' => true, 'reply' => mb_substr($reply, 0, 1200), 'chips' => $chips, 'actions' => $actions]);
