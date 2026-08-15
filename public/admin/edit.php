<?php

declare(strict_types=1);

require __DIR__ . "/lib.php";
require_login();

$posts = load_posts();
$editingSlug = isset($_GET["slug"]) ? (string) $_GET["slug"] : "";
$current = $editingSlug !== "" ? find_post($posts, $editingSlug) : null;
$error = "";

$defaultType = isset($_GET["type"]) && $_GET["type"] === "noticias" ? "noticias" : "blog";
$title = (string) ($current["title"] ?? "");
$description = (string) ($current["description"] ?? "");
$type = (string) ($current["type"] ?? $defaultType);
if ($type !== "noticias") {
    $type = "blog";
}
$category = (string) ($current["category"] ?? ($type === "noticias" ? "Notícias" : "Blog"));
$date = (string) ($current["date"] ?? date("Y-m-d"));
$content = (string) ($current["content"] ?? "");
$cover = (string) ($current["cover"] ?? "");

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    csrf_check();
    $title = trim((string) ($_POST["title"] ?? ""));
    $description = trim((string) ($_POST["description"] ?? ""));
    $type = (string) ($_POST["type"] ?? "blog") === "noticias" ? "noticias" : "blog";
    $category = trim((string) ($_POST["category"] ?? "")) ?: ($type === "noticias" ? "Notícias" : "Blog");
    $date = trim((string) ($_POST["date"] ?? date("Y-m-d")));
    $content = trim((string) ($_POST["content"] ?? ""));
    $cover = (string) ($current["cover"] ?? $cover);

    try {
        if ($title === "" || $content === "") {
            throw new RuntimeException("Preencha o título e o texto.");
        }
        $slug = unique_slug(slugify($title), $posts, $editingSlug !== "" ? $editingSlug : null);
        $uploaded = handle_cover_upload($slug);
        if ($uploaded) {
            $cover = $uploaded;
        }
        if ($cover === "") {
            throw new RuntimeException("Envie uma imagem de capa (foto).");
        }
        if ($description === "") {
            $plain = preg_replace("/\s+/", " ", $content) ?? $content;
            $description = function_exists("mb_substr")
                ? mb_substr($plain, 0, 180)
                : substr($plain, 0, 180);
        }

        $record = [
            "slug" => $slug,
            "title" => $title,
            "description" => $description,
            "date" => $date,
            "category" => $category,
            "cover" => $cover,
            "content" => $content,
            "type" => $type,
            "published" => true,
        ];

        $next = [];
        $replaced = false;
        foreach ($posts as $post) {
            if ($editingSlug !== "" && ($post["slug"] ?? "") === $editingSlug) {
                $next[] = $record;
                $replaced = true;
            } else {
                $next[] = $post;
            }
        }
        if (!$replaced) {
            array_unshift($next, $record);
        }
        save_posts($next);
        header("Location: /admin/posts.php?type=" . rawurlencode($type));
        exit;
    } catch (RuntimeException $exception) {
        $error = $exception->getMessage();
    }
}

$isNews = $type === "noticias";
admin_header($current ? "Editar publicação" : ($isNews ? "Nova notícia" : "Novo post do blog"));
admin_nav();
?>
  <h1><?= $current ? "Editar publicação" : ($isNews ? "Nova notícia" : "Novo post do blog") ?></h1>
  <p class="lead">Escolha se é <strong>Notícia</strong> ou <strong>Blog</strong>, preencha os campos e envie a foto de capa.</p>

  <div class="card">
    <?php if ($error !== ""): ?><p class="error"><?= h($error) ?></p><?php endif; ?>
    <form method="post" enctype="multipart/form-data">
      <input type="hidden" name="csrf" value="<?= h(csrf_token()) ?>" />

      <label for="type">Onde publicar?</label>
      <select id="type" name="type" required>
        <option value="noticias" <?= $type === "noticias" ? "selected" : "" ?>>Notícias (página Notícias + home)</option>
        <option value="blog" <?= $type === "blog" ? "selected" : "" ?>>Blog (página Blog + home)</option>
      </select>
      <p class="hint">Notícias = atualizações rápidas. Blog = textos mais longos.</p>

      <label for="title">Título</label>
      <input id="title" name="title" type="text" required value="<?= h($title) ?>" placeholder="Ex.: Corredores exclusivos reduzem tempo de viagem" />

      <label for="description">Resumo curto (aparece no card)</label>
      <input id="description" name="description" type="text" value="<?= h($description) ?>" placeholder="Uma frase para atrair o leitor" />
      <p class="hint">Se deixar em branco, usamos o início do texto.</p>

      <label for="category">Categoria</label>
      <input id="category" name="category" type="text" value="<?= h($category) ?>" placeholder="<?= $isNews ? "Notícias" : "Blog" ?>" />

      <label for="date">Data de publicação</label>
      <input id="date" name="date" type="date" required value="<?= h($date) ?>" />

      <label for="cover">Foto de capa</label>
      <input id="cover" name="cover" type="file" accept="image/jpeg,image/png,image/webp" <?= $cover === "" ? "required" : "" ?> />
      <p class="hint">JPG, PNG ou WEBP · até 5 MB · de preferência paisagem</p>
      <?php if ($cover !== ""): ?>
        <p class="muted" style="margin-top:0.6rem">Capa atual:</p>
        <img class="thumb" src="<?= h($cover) ?>" alt="" style="width:220px;height:120px" />
      <?php endif; ?>

      <label for="content">Texto</label>
      <textarea id="content" name="content" required placeholder="Escreva o conteúdo aqui. Separe os parágrafos com uma linha em branco."><?= h($content) ?></textarea>

      <div class="actions">
        <button class="btn btn-amber" type="submit"><?= $current ? "Salvar alterações" : "Publicar" ?></button>
        <a class="btn btn-ghost" href="/admin/posts.php">Cancelar</a>
      </div>
    </form>
  </div>
<?php admin_footer(); ?>
