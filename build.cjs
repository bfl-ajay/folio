
const fs = require("fs");

fs.rmSync("dist", { recursive: true, force: true });
fs.mkdirSync("dist", { recursive: true });

fs.copyFileSync("index.html", "dist/index.html");
fs.copyFileSync("index.js", "dist/index.js");

fs.cpSync("assets", "dist/assets", { recursive: true });
fs.cpSync("css", "dist/css", { recursive: true });

console.log("Static website build completed successfully.");
