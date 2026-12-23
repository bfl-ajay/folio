const fs = require("fs");
const path = require("path");

const output = path.join(__dirname, "dist");

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

const allowedExtensions = [
  ".html", ".css", ".js", ".mjs",
  ".png", ".jpg", ".jpeg", ".svg",
  ".webp", ".ico", ".gif", ".woff",
  ".woff2", ".ttf", ".mp4", ".webm"
];

for (const entry of fs.readdirSync(__dirname, {
  withFileTypes: true
})) {
  if (entry.isFile() &&
      allowedExtensions.includes(path.extname(entry.name))) {
    fs.copyFileSync(
      path.join(__dirname, entry.name),
      path.join(output, entry.name)
    );
  }
}

for (const dir of [
  "assets", "images", "img", "css",
  "js", "fonts", "public", "videos"
]) {
  if (fs.existsSync(path.join(__dirname, dir))) {
    fs.cpSync(
      path.join(__dirname, dir),
      path.join(output, dir),
      { recursive: true }
    );
  }
}

if (!fs.existsSync(path.join(output, "index.html"))) {
  throw new Error("Build failed: index.html not found");
}

console.log("Static website built successfully in dist/");
