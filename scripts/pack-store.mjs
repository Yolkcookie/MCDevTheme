/* 生成专供 Microsoft Edge Add-ons / Chrome Web Store 上传的纯净扩展 ZIP 包（排除 dist/、scripts/、themes/、docs/）。 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const manifest = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'manifest.json'), 'utf8'));
const distDir = path.join(ROOT_DIR, 'dist');
fs.mkdirSync(distDir, { recursive: true });

const stageDir = path.join(distDir, '.store-stage');
fs.rmSync(stageDir, { recursive: true, force: true });
fs.mkdirSync(stageDir, { recursive: true });

const includeItems = ['manifest.json', 'icons', 'src', 'LICENSE'];
for (const rel of includeItems) {
  const srcPath = path.join(ROOT_DIR, rel);
  if (!fs.existsSync(srcPath)) continue;
  fs.cpSync(srcPath, path.join(stageDir, rel), { recursive: true });
}

const zipName = `MCDevTheme-edge-store-v${manifest.version}.zip`;
const zipPath = path.join(distDir, zipName);
for (const f of fs.readdirSync(distDir)) {
  if (/^MCDevTheme-edge-store-v.*\.zip$/.test(f)) {
    fs.unlinkSync(path.join(distDir, f));
  }
}

const psScript = `
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem
$stage = '${stageDir.replace(/'/g, "''")}'
$dest = '${zipPath.replace(/'/g, "''")}'
$zip = [System.IO.Compression.ZipFile]::Open($dest, [System.IO.Compression.ZipArchiveMode]::Create)
try {
  Get-ChildItem -Path $stage -Recurse -File | ForEach-Object {
    $rel = $_.FullName.Substring($stage.Length + 1).Replace('\\', '/')
    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $_.FullName, $rel, [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
  }
} finally {
  $zip.Dispose()
}
`;

execFileSync('powershell.exe', ['-NoProfile', '-Command', psScript], { stdio: 'inherit' });

fs.rmSync(stageDir, { recursive: true, force: true });
const stat = fs.statSync(zipPath);
console.log(`Built store package: ${zipPath} (${(stat.size / 1024).toFixed(1)} KB)`);
