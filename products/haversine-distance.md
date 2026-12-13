# Distance

Distance between two coordinates using the Haversine formula.

| | |
| --- | --- |
| Endpoint | `/v1/geo/distance` |
| Category | Geocoding & Address |
| Price | Free |
| Auth | `Authorization: Bearer phx_...` |

## Parameters

| Name | Type | Required | Notes |
| --- | --- | --- | --- |
| `lat1` | number | required | 第一个点纬度 |
| `lng1` | number | required | 第一个点经度 |
| `lat2` | number | required | 第二个点纬度 |
| `lng2` | number | required | 第二个点经度 |

Required: `lat1`, `lng1`, `lat2`, `lng2`. Missing them returns `400` with code `INVALID_INPUT`.

## Request

GET and POST are both accepted. Query parameters and a JSON body are merged, and the body wins on conflicts.

```bash
curl -X GET 'https://api.phlumpex.com/v1/geo/distance?lat1=39.9087&lng1=116.4565&lat2=31.2304&lng2=121.4737' \
  -H 'Authorization: Bearer $PHX_KEY'
```

```bash
curl -X POST 'https://api.phlumpex.com/v1/geo/distance' \
  -H 'Authorization: Bearer $PHX_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
  "lat1": 39.9087,
  "lng1": 116.4565,
  "lat2": 31.2304,
  "lng2": 121.4737
}'
```

## Response

```json
{
  "success": true,
  "product": "haversine-distance",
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
