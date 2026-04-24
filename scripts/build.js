const {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} = require("fs");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");

const copyTargets = [
  "config",
  "controllers",
  "middleware",
  "models",
  "routes",
  "utils",
  "uploads",
  "server.js",
  "seedAdmin.js",
  "package-lock.json",
];

rmSync(distDir, { recursive: true, force: true });
mkdirSync(distDir, { recursive: true });

for (const target of copyTargets) {
  const sourcePath = path.join(rootDir, target);

  if (!existsSync(sourcePath)) {
    continue;
  }

  const destinationPath = path.join(distDir, target);
  cpSync(sourcePath, destinationPath, { recursive: true });
}

const packageJsonPath = path.join(rootDir, "package.json");
const packageJson = JSON.parse(readFileSync(packageJsonPath, "utf8"));

const distPackageJson = {
  ...packageJson,
  main: "server.js",
  scripts: {
    start: "node server.js",
    "seed:admin": "node seedAdmin.js",
  },
};

writeFileSync(
  path.join(distDir, "package.json"),
  `${JSON.stringify(distPackageJson, null, 2)}\n`
);

console.log("Build complete. Deployment files are available in dist/.");
