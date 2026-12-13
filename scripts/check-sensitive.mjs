#!/usr/bin/env node
/**
 * 公开前敏感信息扫描。命中任一规则即退出码 1。
 * 用法: node scripts/check-sensitive.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SKIP_DIRS = new Set(['.git', 'node_modules', 'scripts']);

const RULES = [
  { name: 'API key (phx_)', re: /phx_[A-Za-z0-9_-]{16,}/g },
  { name: 'Resend key (re_)', re: /re_[A-Za-z0-9]{20,}/g },
  { name: 'Internal host', re: /\b43\.142\.\d+\.\d+\b/g },
  { name: 'DB connection string', re: /(?:mysql|mariadb|redis|postgres):\/\/[^\s)]+/g },
  { name: 'Password assignment', re: /(?:password|passwd|secret|api[_-]?key)\s*[:=]\s*['"][^'"]{6,}['"]/gi },
  { name: 'Private key block', re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/g }
];

const files = [];
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') && entry.name !== '.gitignore') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) walk(full);
    } else if (/\.(md|markdown|yml|yaml|txt)$/.test(entry.name)) {
      files.push(full);
    }
  }
};
walk(ROOT);

const hits = [];
for (const file of files) {
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, i) => {
    for (const rule of RULES) {
      if (rule.re.test(line)) {
        hits.push(`${path.relative(ROOT, file)}:${i + 1}  ${rule.name}`);
      }
      rule.re.lastIndex = 0;
    }
  });
}

if (hits.length) {
  console.error(`sensitive check failed: ${hits.length} hit(s)`);
  hits.slice(0, 20).forEach((h) => console.error('  ' + h));
  process.exit(1);
}
console.log(`sensitive check passed: ${files.length} files scanned`);
