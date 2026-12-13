# TradSimp

Convert between Traditional and Simplified Chinese.

| | |
| --- | --- |
| Endpoint | `/v1/text/trad-simp` |
| Category | Text Processing |
| Price | Free |
| Auth | `Authorization: Bearer phx_...` |

## Parameters

| Name | Type | Required | Notes |
| --- | --- | --- | --- |
| `text` | string | required | 待转换文本 |
| `direction` | string | optional | auto / t2s / s2t |

Required: `text`. Missing them returns `400` with code `INVALID_INPUT`.

## Request

GET and POST are both accepted. Query parameters and a JSON body are merged, and the body wins on conflicts.

```bash
curl -X GET 'https://api.phlumpex.com/v1/text/trad-simp?text=%E6%BC%A2%E5%AD%97%E8%BD%89%E6%8F%9B' \
  -H 'Authorization: Bearer $PHX_KEY'
```

```bash
curl -X POST 'https://api.phlumpex.com/v1/text/trad-simp' \
  -H 'Authorization: Bearer $PHX_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
  "text": "漢字轉換",
  "direction": "auto"
}'
```

## Response

```json
{
  "success": true,
  "product": "trad-simp-convert",
  "billing": { "charged": 0, "reason": "Free quota deducted" },
  "call": { "id": "cl_xxx", "cached": false },
  "data": {},
  "error": null
}
```

`data` 的具体字段取决于产品，以实际调用返回为准。响应始终带 `provider` 字段，标明数据来自哪个上游。

## Errors

| Status | Code | Meaning |
| --- | --- | --- |
| 400 | `INVALID_INPUT` | 缺少必填参数或格式不合法 |
| 401 | `INVALID_API_KEY` | Key 无效、已禁用或已过期 |
| 402 | `PAYMENT_REQUIRED` | 免费额度用尽且余额不足 |
| 403 | `PRODUCT_DISABLED` | 该产品已由管理员关闭 |
| 502 | `UPSTREAM_ERROR` | 上游不可用，本次不计费 |
