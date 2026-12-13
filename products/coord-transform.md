# CoordTransform

Convert coordinates between GCJ-02, BD-09 and WGS-84.

| | |
| --- | --- |
| Endpoint | `/v1/geo/transform` |
| Category | Geocoding & Address |
| Price | $0.005 per call |
| Auth | `Authorization: Bearer phx_...` |

## Parameters

| Name | Type | Required | Notes |
| --- | --- | --- | --- |
| `lat` | number | required | 纬度 |
| `lng` | number | required | 经度 |
| `from` | string | optional | 源坐标系，支持 GCJ-02 / BD-09 / WGS-84 |
| `to` | string | optional | 目标坐标系 |

Required: `lat`, `lng`. Missing them returns `400` with code `INVALID_INPUT`.

## Request

GET and POST are both accepted. Query parameters and a JSON body are merged, and the body wins on conflicts.

```bash
curl -X GET 'https://api.phlumpex.com/v1/geo/transform?lat=39.9087&lng=116.4565' \
  -H 'Authorization: Bearer $PHX_KEY'
```

```bash
curl -X POST 'https://api.phlumpex.com/v1/geo/transform' \
  -H 'Authorization: Bearer $PHX_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
  "lat": 39.9087,
  "lng": 116.4565,
  "from": "GCJ-02",
  "to": "WGS-84"
}'
```

## Response

```json
{
  "success": true,
  "product": "coord-transform",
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
