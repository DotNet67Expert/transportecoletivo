const { spawn } = require("node:child_process");
const path = require("node:path");
const fs = require("node:fs");

const phpDir = path.join(__dirname, "..", "tools", "php");
const phpExe = path.join(phpDir, "php.exe");
const phpIni = path.join(phpDir, "php.ini");
const publicDir = path.join(__dirname, "..", "public");

if (!fs.existsSync(phpExe)) {
  console.error("PHP not found. Run: npm run admin:setup");
  process.exit(1);
}

console.log("Admin PHP: http://localhost:8080/admin/");
console.log("Site Next.js: http://localhost:3000  (run npm run dev in another terminal)");

const child = spawn(phpExe, ["-c", phpIni, "-S", "127.0.0.1:8080"], {
  cwd: publicDir,
  stdio: "inherit",
  windowsHide: true,
});

child.on("exit", (code) => process.exit(code ?? 0));
