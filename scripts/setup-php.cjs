const { execSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const https = require("node:https");

const root = path.join(__dirname, "..");
const phpDir = path.join(root, "tools", "php");
const zipPath = path.join(root, "tools", "php.zip");
const url =
  "https://windows.php.net/downloads/releases/latest/php-8.3-nts-Win32-vs16-x64-latest.zip";

const download = (dest) =>
  new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    const get = (target) => {
      https
        .get(target, (response) => {
          if (response.statusCode && response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
            get(response.headers.location);
            return;
          }
          if (response.statusCode !== 200) {
            reject(new Error(`Download failed: ${response.statusCode}`));
            return;
          }
          response.pipe(file);
          file.on("finish", () => file.close(resolve));
        })
        .on("error", reject);
    };
    get(url);
  });

const main = async () => {
  fs.mkdirSync(path.join(root, "tools"), { recursive: true });
  if (!fs.existsSync(path.join(phpDir, "php.exe"))) {
    console.log("Downloading portable PHP 8.3...");
    await download(zipPath);
    fs.mkdirSync(phpDir, { recursive: true });
    execSync(`tar -xf "${zipPath}" -C "${phpDir}"`, { stdio: "inherit" });
    fs.unlinkSync(zipPath);
  }

  const iniSource = path.join(phpDir, "php.ini-development");
  const iniDest = path.join(phpDir, "php.ini");
  if (fs.existsSync(iniSource) && !fs.existsSync(iniDest)) {
    let ini = fs.readFileSync(iniSource, "utf8");
    ini = ini.replace(/;extension_dir = "ext"/, 'extension_dir = "ext"');
    ini = ini.replace(/;extension=mbstring/, "extension=mbstring");
    ini = ini.replace(/;extension=fileinfo/, "extension=fileinfo");
    ini = ini.replace(/;extension=gd/, "extension=gd");
    ini = ini.replace(/upload_max_filesize = 2M/, "upload_max_filesize = 8M");
    ini = ini.replace(/post_max_size = 8M/, "post_max_size = 12M");
    fs.writeFileSync(iniDest, ini);
  }

  console.log("PHP ready at tools/php/php.exe");
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
