<?php

declare(strict_types=1);

session_start();

const BLOG_JSON = __DIR__ . "/../data/blog-posts.json";
const UPLOAD_DIR = __DIR__ . "/../uploads/blog";
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = [
    "image/jpeg" => "jpg",
    "image/png" => "png",
    "image/webp" => "webp",
];

function admin_config(): array
{
    return require __DIR__ . "/config.php";
}

function require_login(): void
{
    if (!empty($_SESSION["admin_ok"])) {
        return;
    }
    header("Location: /admin/");
    exit;
}

function csrf_token(): string
{
    if (empty($_SESSION["csrf"])) {
        $_SESSION["csrf"] = bin2hex(random_bytes(16));
    }
    return $_SESSION["csrf"];
}

function csrf_check(): void
{
    $token = $_POST["csrf"] ?? "";
    if (!hash_equals(csrf_token(), is_string($token) ? $token : "")) {
        http_response_code(400);
        exit("Token inválido. Atualize a página e tente de novo.");
    }
}

function load_posts(): array
{
    if (!is_file(BLOG_JSON)) {
        return [];
    }
    $raw = file_get_contents(BLOG_JSON);
    $data = json_decode($raw !== false ? $raw : "[]", true);
    return is_array($data) ? $data : [];
}

function save_posts(array $posts): void
{
    $dir = dirname(BLOG_JSON);
    if (!is_dir($dir)) {
        mkdir($dir, 0755, true);
    }
    file_put_contents(
        BLOG_JSON,
        json_encode(array_values($posts), JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
        LOCK_EX,
    );
}

function slugify(string $text): string
{
    $map = [
        "á" => "a", "à" => "a", "ã" => "a", "â" => "a", "ä" => "a",
        "é" => "e", "ê" => "e", "è" => "e",
        "í" => "i", "î" => "i",
        "ó" => "o", "ô" => "o", "õ" => "o", "ö" => "o",
        "ú" => "u", "ü" => "u",
        "ç" => "c",
        "Á" => "a", "À" => "a", "Ã" => "a", "Â" => "a",
        "É" => "e", "Ê" => "e",
        "Í" => "i",
        "Ó" => "o", "Ô" => "o", "Õ" => "o",
        "Ú" => "u",
        "Ç" => "c",
    ];
    $text = strtr($text, $map);
    $text = strtolower($text);
    $text = preg_replace("/[^a-z0-9]+/", "-", $text) ?? "";
    return trim($text, "-") ?: "post";
}

function unique_slug(string $base, array $posts, ?string $current = null): string
{
    $slug = $base;
    $i = 2;
    $used = [];
    foreach ($posts as $post) {
        if (($post["slug"] ?? "") !== $current) {
            $used[$post["slug"] ?? ""] = true;
        }
    }
    while (isset($used[$slug])) {
        $slug = $base . "-" . $i;
        $i++;
    }
    return $slug;
}

function find_post(array $posts, string $slug): ?array
{
    foreach ($posts as $post) {
        if (($post["slug"] ?? "") === $slug) {
            return $post;
        }
    }
    return null;
}

function h(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, "UTF-8");
}

function handle_cover_upload(string $slug): ?string
{
    if (empty($_FILES["cover"]["tmp_name"]) || !is_uploaded_file($_FILES["cover"]["tmp_name"])) {
        return null;
    }
    if (($_FILES["cover"]["error"] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
        throw new RuntimeException("Falha no envio da imagem.");
    }
    if (($_FILES["cover"]["size"] ?? 0) > MAX_IMAGE_BYTES) {
        throw new RuntimeException("A imagem deve ter no máximo 5 MB.");
    }

    $info = getimagesize($_FILES["cover"]["tmp_name"]);
    $mime = is_array($info) ? ($info["mime"] ?? "") : "";
    if (!isset(ALLOWED_IMAGE_TYPES[$mime])) {
        throw new RuntimeException("Envie uma imagem JPG, PNG ou WEBP.");
    }

    if (!is_dir(UPLOAD_DIR)) {
        mkdir(UPLOAD_DIR, 0755, true);
    }

    $ext = ALLOWED_IMAGE_TYPES[$mime];
    $name = $slug . "-" . bin2hex(random_bytes(4)) . "." . $ext;
    $dest = UPLOAD_DIR . "/" . $name;
    if (!move_uploaded_file($_FILES["cover"]["tmp_name"], $dest)) {
        throw new RuntimeException("Não foi possível gravar a imagem no servidor.");
    }
    return "/uploads/blog/" . $name;
}

function admin_header(string $title): void
{
    echo "<!doctype html><html lang=\"pt-BR\"><head><meta charset=\"utf-8\" />";
    echo "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />";
    echo "<meta name=\"robots\" content=\"noindex,nofollow\" />";
    echo "<title>" . h($title) . " | Área do autor</title>";
    echo "<link rel=\"stylesheet\" href=\"/admin/admin.css\" />";
    echo "</head><body>";
}

function admin_nav(): void
{
    echo "<header class=\"top\"><div class=\"wrap bar\">";
    echo "<div class=\"brand\">";
    echo "<img src=\"/images/logo-tc.png\" alt=\"\" />";
    echo "<div><strong>Painel do autor</strong><span>Publicar notícias e blog</span></div>";
    echo "</div>";
    echo "<nav class=\"nav\">";
    echo "<a href=\"/admin/posts.php\">Minhas publicações</a>";
    echo "<a class=\"primary\" href=\"/admin/edit.php?type=noticias\">Nova notícia</a>";
    echo "<a class=\"primary\" href=\"/admin/edit.php?type=blog\">Novo blog</a>";
    echo "<a href=\"/\" target=\"_blank\" rel=\"noreferrer\">Ver site</a>";
    echo "<a href=\"/admin/logout.php\">Sair</a>";
    echo "</nav></div></header><main class=\"page\"><div class=\"wrap\">";
}

function admin_footer(): void
{
    echo "</div></main></body></html>";
}
