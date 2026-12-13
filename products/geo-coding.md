# GeoCoding

Convert between coordinates and addresses in both directions.

| | |
| --- | --- |
| Endpoint | `/v1/geo/encode` |
| Category | Geocoding & Address |
| Price | $0.015 per call |
| Auth | `Authorization: Bearer phx_...` |

## Parameters

| Name | Type | Required | Notes |
| --- | --- | --- | --- |
| `address` | string | optional | 正向地理编码，与 lat+lng 二选一 |
| `lat` | number | optional | 反向地理编码，需与 lng 同时提供 |
| `lng` | number | optional | 反向地理编码，需与 lat 同时提供 |

Provide either `address` for forward geocoding, or `lat` + `lng` for reverse geocoding.

## Request

GET and POST are both accepted. Query parameters and a JSON body are merged, and the body wins on conflicts.

```bash
curl -X GET 'https://api.phlumpex.com/v1/geo/encode?address=%E5%8C%97%E4%BA%AC%E5%B8%82%E6%9C%9D%E9%98%B3%E5%8C%BA%E5%BB%BA%E5%9B%BD%E9%97%A8%E5%A4%96%E5%A4%A7%E8%A1%971%E5%8F%B7' \
  -H 'Authorization: Bearer $PHX_KEY'
```

```bash
curl -X POST 'https://api.phlumpex.com/v1/geo/encode' \
  -H 'Authorization: Bearer $PHX_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
  "address": "北京市朝阳区建国门外大街1号",
  "lat": 39.9087,
  "lng": 116.4565
}'
```

## Response

```json
{
  "success": true,
  "product": "geo-coding",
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
