# Divisions

Query the administrative division tree of China.

| | |
| --- | --- |
| Endpoint | `/v1/admin/divisions` |
| Category | Geocoding & Address |
| Price | $0.02 per call |
| Auth | `Authorization: Bearer phx_...` |

## Parameters

| Name | Type | Required | Notes |
| --- | --- | --- | --- |
| `keywords` | string | optional | 留空返回全部省级区划 |
| `subdistrict` | number | optional | 下钻层级，默认 1 |

No parameters required; without `keywords` the full province list is returned.

## Request

GET and POST are both accepted. Query parameters and a JSON body are merged, and the body wins on conflicts.

```bash
curl -X GET 'https://api.phlumpex.com/v1/admin/divisions?keywords=%E5%8C%97%E4%BA%AC' \
  -H 'Authorization: Bearer $PHX_KEY'
```

```bash
curl -X POST 'https://api.phlumpex.com/v1/admin/divisions' \
  -H 'Authorization: Bearer $PHX_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
  "keywords": "北京",
  "subdistrict": 2
}'
```

## Response

```json
{
  "success": true,
  "product": "admin-divisions",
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
