#!/usr/bin/env node
/**
 * 从私有代码仓的 brand.js 生成 API 文档页。
 *
 * 用法:
 *   node scripts/gen-products.mjs
 *   PHX_CODE_REPO=/path/to/phlumpex node scripts/gen-products.mjs
 *
 * 生成物会写进本仓 products/ 与 README.md 的索引表，生成后需要一起提交。
 * 参数定义来自 api-server/src/services/executors.js，改动执行器时请同步 PARAMS。
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DOCS_ROOT = path.resolve(__dirname, '..');
const CODE_REPO = process.env.PHX_CODE_REPO || path.resolve(DOCS_ROOT, '../phlumpex');
const BASE_URL = 'https://api.phlumpex.com';

const require = createRequire(import.meta.url);
const brand = require(path.join(CODE_REPO, 'console-server/src/config/brand.js'));

/** 各产品的参数定义（与 executors.js 对齐） */
const PARAMS = {
  'address-parsing': [
    { name: 'address', type: 'string', required: true, example: '北京市朝阳区建国门外大街1号国贸大厦', note: '待解析的完整地址' }
  ],
  'address-verify': [
    { name: 'address', type: 'string', required: true, example: '北京市朝阳区建国门外大街1号', note: '待校验地址' },
    { name: 'postalCode', type: 'string', required: false, example: '100020', note: '已知邮编，可提升校验精度' }
  ],
  'geo-coding': [
    { name: 'address', type: 'string', required: false, example: '北京市朝阳区建国门外大街1号', note: '正向地理编码，与 lat+lng 二选一' },
    { name: 'lat', type: 'number', required: false, example: '39.9087', note: '反向地理编码，需与 lng 同时提供' },
    { name: 'lng', type: 'number', required: false, example: '116.4565', note: '反向地理编码，需与 lat 同时提供' }
  ],
  'ip-location': [
    { name: 'ip', type: 'string', required: false, example: '8.8.8.8', note: '留空时默认使用 8.8.8.8' }
  ],
  'postal-code-lookup': [
    { name: 'address', type: 'string', required: true, example: '北京市朝阳区建国门外大街1号', note: '用于推断邮编的地址' }
  ],
  'admin-divisions': [
    { name: 'keywords', type: 'string', required: false, example: '北京', note: '留空返回全部省级区划' },
    { name: 'subdistrict', type: 'number', required: false, example: '2', note: '下钻层级，默认 1' }
  ],
  'coord-transform': [
    { name: 'lat', type: 'number', required: true, example: '39.9087', note: '纬度' },
    { name: 'lng', type: 'number', required: true, example: '116.4565', note: '经度' },
    { name: 'from', type: 'string', required: false, example: 'GCJ-02', note: '源坐标系，支持 GCJ-02 / BD-09 / WGS-84' },
    { name: 'to', type: 'string', required: false, example: 'WGS-84', note: '目标坐标系' }
  ],
  'haversine-distance': [
    { name: 'lat1', type: 'number', required: true, example: '39.9087', note: '第一个点纬度' },
    { name: 'lng1', type: 'number', required: true, example: '116.4565', note: '第一个点经度' },
    { name: 'lat2', type: 'number', required: true, example: '31.2304', note: '第二个点纬度' },
    { name: 'lng2', type: 'number', required: true, example: '121.4737', note: '第二个点经度' }
  ],
  'id-card-lookup': [
    { name: 'id', type: 'string', required: true, example: '11010519491231002X', note: '别名 idCard' }
  ],
  'phone-lookup': [
    { name: 'phone', type: 'string', required: true, example: '13800138000', note: '别名 number' }
  ],
  'bank-card-lookup': [
    { name: 'cardNumber', type: 'string', required: true, example: '6222020200112233446', note: '别名 card' }
  ],
  'imei-validate': [
    { name: 'imei', type: 'string', required: true, example: '490154203237518', note: '别名 number' }
  ],
  'isbn-validate': [
    { name: 'isbn', type: 'string', required: true, example: '9787111128069', note: '别名 code' }
  ],
  'ip-subnet-calc': [
    { name: 'ip', type: 'string', required: true, example: '192.168.1.10', note: 'IPv4 或 IPv6 地址' },
    { name: 'cidr', type: 'number', required: true, example: '24', note: '掩码位数' }
  ],
  'password-strength': [
    { name: 'password', type: 'string', required: true, example: 'P@ssw0rd2026', note: '别名 pwd' }
  ],
  'currency-exchange': [
    { name: 'from', type: 'string', required: false, example: 'CNY', note: '源币种，默认 CNY' },
    { name: 'to', type: 'string', required: false, example: 'USD', note: '目标币种，默认 USD' },
    { name: 'amount', type: 'number', required: false, example: '100', note: '金额，默认 1' }
  ],
  'chinese-pinyin': [
    { name: 'text', type: 'string', required: true, example: '北京市朝阳区', note: '待转换文本' },
    { name: 'withTone', type: 'boolean', required: false, example: 'false', note: '是否带声调' },
    { name: 'uppercase', type: 'boolean', required: false, example: 'false', note: '是否大写输出' }
  ],
  'sensitive-word': [
    { name: 'text', type: 'string', required: true, example: '这是一段待检测文本', note: '待检测内容' }
  ],
  'license-plate-parse': [
    { name: 'plate', type: 'string', required: true, example: '京A12345', note: '车牌号' }
  ],
  'express-no-identify': [
    { name: 'trackingNo', type: 'string', required: true, example: 'SF1234567890', note: '快递单号' }
  ],
  'trad-simp-convert': [
    { name: 'text', type: 'string', required: true, example: '漢字轉換', note: '待转换文本' },
    { name: 'direction', type: 'string', required: false, example: 'auto', note: 'auto / t2s / s2t' }
  ]
};

/** 英文描述，用于公开文档；中文描述保留在 brand.js 里作为内部说明 */
const DESC_EN = {
  'address-parsing': 'Parse and normalize Chinese addresses into province, city, district and street.',
  'address-verify': 'Validate whether an address is deliverable, with a postal code when available.',
  'geo-coding': 'Convert between coordinates and addresses in both directions.',
  'ip-location': 'Resolve an IP address to country, province, city and ISP.',
  'postal-code-lookup': 'Look up the postal code for a given address.',
  'admin-divisions': 'Query the administrative division tree of China.',
  'coord-transform': 'Convert coordinates between GCJ-02, BD-09 and WGS-84.',
  'haversine-distance': 'Distance between two coordinates using the Haversine formula.',
  'id-card-lookup': 'Parse a Chinese ID number and verify its checksum.',
  'phone-lookup': 'Identify carrier and registration region for a mobile number.',
  'bank-card-lookup': 'Validate a bank card number and identify the issuing bank.',
  'imei-validate': 'Validate an IMEI and identify the device brand from its TAC.',
  'isbn-validate': 'Validate ISBN-10 and ISBN-13 numbers.',
  'ip-subnet-calc': 'Compute IPv4 and IPv6 subnets from a CIDR block.',
  'password-strength': 'Score password strength by entropy and composition rules.',
  'currency-exchange': 'Convert amounts between currencies.',
  'chinese-pinyin': 'Convert Chinese text to pinyin.',
  'sensitive-word': 'Detect sensitive words in a piece of text.',
  'license-plate-parse': 'Parse a Chinese license plate into province and plate number.',
  'express-no-identify': 'Identify the courier from a tracking number.',
  'trad-simp-convert': 'Convert between Traditional and Simplified Chinese.'
};

const CATEGORY_LABEL = {
  address: 'Geocoding & Address',
  identity: 'Validation',
  network: 'Network & Finance',
  finance: 'Finance',
  text: 'Text Processing'
};

const CATEGORY_ORDER = ['address', 'identity', 'network', 'finance', 'text'];

/** 必填规则不是简单的“每个参数都必填”时，用这里的说明覆盖 */
const REQUIREMENT = {
  'geo-coding': 'Provide either `address` for forward geocoding, or `lat` + `lng` for reverse geocoding.',
  'admin-divisions': 'No parameters required; without `keywords` the full province list is returned.',
  'ip-location': 'No parameters required; defaults to `8.8.8.8`.',
  'currency-exchange': 'No parameters required; defaults to `CNY` → `USD`, amount `1`.'
};

const priceLabel = (p) => (p > 0 ? `$${p} per call` : 'Free');

function sampleQuery(params) {
  const picked = params.filter((p) => p.required);
  const list = picked.length ? picked : params.slice(0, 1);
  return list.map((p) => `${p.name}=${encodeURIComponent(p.example)}`).join('&');
}

function renderPage(product) {
  const params = PARAMS[product.key] || [];
  const required = params.filter((p) => p.required).map((p) => p.name);
  const query = sampleQuery(params);
  const url = `${BASE_URL}${product.endpoint}${query ? '?' + query : ''}`;
  const paramRows = params.length
    ? params.map((p) => `| \`${p.name}\` | ${p.type} | ${p.required ? 'required' : 'optional'} | ${p.note} |`).join('\n')
    : '| - | - | - | 无需参数 |';

  const bodySample = params.length
    ? JSON.stringify(Object.fromEntries(params.map((p) => [p.name, p.type === 'number' ? Number(p.example) : p.example])), null, 2)
    : '{}';

  return `# ${product.name}

${DESC_EN[product.key] || product.description}

| | |
| --- | --- |
| Endpoint | \`${product.endpoint}\` |
| Category | ${CATEGORY_LABEL[product.category] || product.category} |
| Price | ${priceLabel(product.pricePerCall)} |
| Auth | \`Authorization: Bearer phx_...\` |

## Parameters

| Name | Type | Required | Notes |
| --- | --- | --- | --- |
${paramRows}

${REQUIREMENT[product.key] || (required.length ? `Required: ${required.map((n) => '`' + n + '`').join(', ')}. Missing them returns \`400\` with code \`INVALID_INPUT\`.` : 'This endpoint accepts no required parameters.')}

## Request

GET and POST are both accepted. Query parameters and a JSON body are merged, and the body wins on conflicts.

\`\`\`bash
curl -X GET '${url}' \\
  -H 'Authorization: Bearer $PHX_KEY'
\`\`\`

\`\`\`bash
curl -X POST '${BASE_URL}${product.endpoint}' \\
  -H 'Authorization: Bearer $PHX_KEY' \\
  -H 'Content-Type: application/json' \\
  -d '${bodySample}'
\`\`\`

## Response

\`\`\`json
{
  "success": true,
  "product": "${product.key}",
  "billing": { "charged": 0, "reason": "Free quota deducted" },
  "call": { "id": "cl_xxx", "cached": false },
  "data": {},
  "error": null
}
\`\`\`

\`data\` 的具体字段取决于产品，以实际调用返回为准。响应始终带 \`provider\` 字段，标明数据来自哪个上游。

## Errors

| Status | Code | Meaning |
| --- | --- | --- |
| 400 | \`INVALID_INPUT\` | 缺少必填参数或格式不合法 |
| 401 | \`INVALID_API_KEY\` | Key 无效、已禁用或已过期 |
| 402 | \`PAYMENT_REQUIRED\` | 免费额度用尽且余额不足 |
| 403 | \`PRODUCT_DISABLED\` | 该产品已由管理员关闭 |
| 502 | \`UPSTREAM_ERROR\` | 上游不可用，本次不计费 |
`;
}

function renderReadme(products) {
  const sections = CATEGORY_ORDER.map((cat) => {
    const list = products.filter((p) => p.category === cat);
    if (!list.length) return '';
    const rows = list
      .map((p) => `| [${p.name}](./products/${p.key}.md) | \`${p.endpoint}\` | ${priceLabel(p.pricePerCall)} |`)
      .join('\n');
    return `### ${CATEGORY_LABEL[cat] || cat}\n\n| Product | Endpoint | Price |\n| --- | --- | --- |\n${rows}\n`;
  }).filter(Boolean).join('\n');

  return `# Phlumpex API Reference

Phlumpex provides ${products.length} China-ready data APIs under a single host and a single key.

| | |
| --- | --- |
| Base URL | \`${BASE_URL}\` |
| Auth | \`Authorization: Bearer phx_...\` |
| Format | JSON, GET or POST |
| Billing | Pay per successful call, cache hits are free |

## Quick start

\`\`\`bash
curl '${BASE_URL}/v1/address/parse?address=北京市朝阳区建国门外大街1号' \\
  -H 'Authorization: Bearer $PHX_KEY'
\`\`\`

Create a key in the console, then export it:

\`\`\`bash
export PHX_KEY=phx_your_key_here
\`\`\`

## Products

${sections}
## Conventions

- \`GET\` with a query string and \`POST\` with a JSON body are both accepted; body wins on conflicts.
- Every response carries a \`provider\` field naming the upstream data source.
- Missing or malformed input returns \`400 INVALID_INPUT\`; failed upstream calls return \`502\` and are not billed.
- Cache hits are recorded in your call log but are never charged.
`;
}

const products = brand.productMeta.filter((p) => p.status !== 'disabled');
fs.mkdirSync(path.join(DOCS_ROOT, 'products'), { recursive: true });
products.forEach((p) => {
  fs.writeFileSync(path.join(DOCS_ROOT, 'products', `${p.key}.md`), renderPage(p));
});
fs.writeFileSync(path.join(DOCS_ROOT, 'README.md'), renderReadme(products));

console.log(`generated ${products.length} product pages from ${CODE_REPO}`);
console.log(`categories: ${CATEGORY_ORDER.map((c) => `${c}=${products.filter((p) => p.category === c).length}`).join(', ')}`);
