<?php

declare(strict_types=1);

require __DIR__ . "/lib.php";
require_login();

$posts = load_posts();
$message = "";
$filter = (string) ($_GET["type"] ?? "all");
if (!in_array($filter, ["all", "blog", "noticias"], true)) {
    $filter = "all";
}

if ($_SERVER["REQUEST_METHOD"] === "POST" && ($_POST["action"] ?? "") === "delete") {
    csrf_check();
    $slug = (string) ($_POST["slug"] ?? "");
    $posts = array_values(array_filter($posts, static fn(array $post): bool => ($post["slug"] ?? "") !== $slug));
    save_posts($posts);
    $message = "Publicação removida.";
}

usort($posts, static fn(array $a, array $b): int => strcmp((string) ($b["date"] ?? ""), (string) ($a["date"] ?? "")));

$visible = array_values(array_filter($posts, static function (array $post) use ($filter): bool {
    if ($filter === "all") {
        return true;
    }
    $type = ($post["type"] ?? "blog") === "noticias" ? "noticias" : "blog";
    return $type === $filter;
}));

admin_header("Minhas publicações");
admin_nav();
?>
  <h1>Minhas publicações</h1>
  <p class="lead">Aqui você cria <strong>Notícias</strong> e posts do <strong>Blog</strong>. Depois de publicar, o conteúdo aparece no site na hora.</p>

  <div class="steps">
    <div class="step"><b>1. Nova publicação</b><span>Clique no botão amarelo e escolha Notícia ou Blog.</span></div>
    <div class="step"><b>2. Publicar</b><span>Salve. Não precisa enviar arquivos para a Hostinger de novo.</span></div>
    <div class="step"><b>3. Conferir</b><span>Abra “Ver no site” e confira o resultado.</span></div>
  </div>

  <div class="actions" style="margin-top:0;margin-bottom:1rem">
    <a class="btn btn-amber" href="/admin/edit.php?type=noticias">+ Nova notícia</a>
    <a class="btn" href="/admin/edit.php?type=blog">+ Novo post do blog</a>
  </div>

  <div class="tabs" style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:1rem">
    <a class="btn <?= $filter === "all" ? "btn-amber" : "btn-ghost" ?>" href="/admin/posts.php">Todas</a>
    <a class="btn <?= $filter === "noticias" ? "btn-amber" : "btn-ghost" ?>" href="/admin/posts.php?type=noticias">Notícias</a>
    <a class="btn <?= $filter === "blog" ? "btn-amber" : "btn-ghost" ?>" href="/admin/posts.php?type=blog">Blog</a>
  </div>

  <?php if ($message !== ""): ?><p class="success"><?= h($message) ?></p><?php endif; ?>

  <div class="card">
    <?php if ($visible === []): ?>
      <div class="empty">
        <p class="muted">Ainda não há publicações nesta lista.</p>
        <a class="btn btn-amber" href="/admin/edit.php?type=noticias">Criar notícia</a>
        <a class="btn" href="/admin/edit.php?type=blog">Criar post do blog</a>
      </div>
    <?php else: ?>
      <table>
        <thead>
          <tr><th>Capa</th><th>Título</th><th>Tipo</th><th>Data</th><th>Ações</th></tr>
        </thead>
        <tbody>
        <?php foreach ($visible as $post): ?>
          <?php
            $postType = ($post["type"] ?? "blog") === "noticias" ? "noticias" : "blog";
            $viewUrl = "/" . $postType . "/" . rawurlencode((string) ($post["slug"] ?? "")) . "/";
          ?>
          <tr>
            <td data-label="Capa">
              <?php if (!empty($post["cover"])): ?>
                <img class="thumb" src="<?= h((string) $post["cover"]) ?>" alt="" />
              <?php endif; ?>
            </td>
            <td data-label="Título">
              <strong><?= h((string) ($post["title"] ?? "")) ?></strong><br />
              <span class="muted"><?= h((string) ($post["category"] ?? "")) ?></span>
            </td>
            <td data-label="Tipo"><?= $postType === "noticias" ? "Notícia" : "Blog" ?></td>
            <td data-label="Data"><?= h((string) ($post["date"] ?? "")) ?></td>
            <td data-label="Ações">
              <div class="actions" style="margin-top:0">
                <a class="btn" href="/admin/edit.php?slug=<?= h(rawurlencode((string) ($post["slug"] ?? ""))) ?>">Editar</a>
                <a class="btn btn-ghost" href="<?= h($viewUrl) ?>" target="_blank" rel="noreferrer">Ver no site</a>
                <form method="post" onsubmit="return confirm('Tem certeza que deseja excluir esta publicação?');" style="display:inline">
                  <input type="hidden" name="csrf" value="<?= h(csrf_token()) ?>" />
                  <input type="hidden" name="action" value="delete" />
                  <input type="hidden" name="slug" value="<?= h((string) ($post["slug"] ?? "")) ?>" />
                  <button class="btn btn-danger" type="submit">Excluir</button>
                </form>
              </div>
            </td>
          </tr>
        <?php endforeach; ?>
        </tbody>
      </table>
    <?php endif; ?>
  </div>
<?php admin_footer(); ?>
