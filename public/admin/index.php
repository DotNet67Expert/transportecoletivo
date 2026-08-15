<?php

declare(strict_types=1);

require __DIR__ . "/lib.php";

if (!empty($_SESSION["admin_ok"])) {
    header("Location: /admin/posts.php");
    exit;
}

$error = "";
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    csrf_check();
    $_SESSION["login_tries"] = (int) ($_SESSION["login_tries"] ?? 0) + 1;
    if ($_SESSION["login_tries"] > 12) {
        $error = "Muitas tentativas. Aguarde um pouco e tente novamente.";
    } else {
        $config = admin_config();
        $user = trim((string) ($_POST["username"] ?? ""));
        $pass = (string) ($_POST["password"] ?? "");
        $hash = hash("sha256", $pass);
        if (
            hash_equals((string) $config["username"], $user)
            && hash_equals((string) $config["password_sha256"], $hash)
        ) {
            $_SESSION["admin_ok"] = true;
            $_SESSION["login_tries"] = 0;
            header("Location: /admin/posts.php");
            exit;
        }
        $error = "Usuário ou senha incorretos.";
    }
}

admin_header("Entrar");
?>
<div class="login-shell">
  <div class="login-card">
    <img class="logo" src="/images/logo-tc.png" alt="Transporte Coletivo" />
    <h1>Painel do autor</h1>
    <p class="lead">Entre para publicar <strong>notícias</strong> e posts do <strong>blog</strong> (texto e imagem). Não é preciso editar código.</p>
    <?php if ($error !== ""): ?><p class="error"><?= h($error) ?></p><?php endif; ?>
    <form method="post">
      <input type="hidden" name="csrf" value="<?= h(csrf_token()) ?>" />
      <label for="username">Usuário</label>
      <input id="username" name="username" type="text" required autocomplete="username" placeholder="admin" />
      <label for="password">Senha</label>
      <input id="password" name="password" type="password" required autocomplete="current-password" />
      <div class="actions">
        <button class="btn btn-amber" type="submit">Entrar</button>
      </div>
    </form>
    <p class="hint" style="margin-top:1rem">
      <a href="/" style="color:inherit">← Voltar ao site</a>
    </p>
  </div>
</div>
</body></html>
