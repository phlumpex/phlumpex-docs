# Phlumpex API Reference

Phlumpex provides 21 China-ready data APIs under a single host and a single key.

| | |
| --- | --- |
| Base URL | `https://api.phlumpex.com` |
| Auth | `Authorization: Bearer phx_...` |
| Format | JSON, GET or POST |
| Billing | Pay per successful call, cache hits are free |

## Quick start

```bash
curl 'https://api.phlumpex.com/v1/address/parse?address=北京市朝阳区建国门外大街1号' \
  -H 'Authorization: Bearer $PHX_KEY'
```

Create a key in the console, then export it:

```bash
export PHX_KEY=phx_your_key_here
```

## Products

### Geocoding & Address

| Product | Endpoint | Price |
| --- | --- | --- |
| [Address](./products/address-parsing.md) | `/v1/address/parse` | $0.01 per call |
| [AddrVerify](./products/address-verify.md) | `/v1/address/verify` | $0.02 per call |
| [GeoCoding](./products/geo-coding.md) | `/v1/geo/encode` | $0.015 per call |
| [IPLocation](./products/ip-location.md) | `/v1/ip/locate` | $0.005 per call |
| [Postal](./products/postal-code-lookup.md) | `/v1/address/postal` | $0.01 per call |
| [Divisions](./products/admin-divisions.md) | `/v1/admin/divisions` | $0.02 per call |
| [CoordTransform](./products/coord-transform.md) | `/v1/geo/transform` | $0.005 per call |
| [Distance](./products/haversine-distance.md) | `/v1/geo/distance` | Free |

### Validation

| Product | Endpoint | Price |
| --- | --- | --- |
| [IdCard](./products/id-card-lookup.md) | `/v1/user/id-card` | $0.001 per call |
| [PhoneLookup](./products/phone-lookup.md) | `/v1/user/phone` | $0.005 per call |
| [BankCard](./products/bank-card-lookup.md) | `/v1/user/bank-card` | $0.001 per call |
| [IMEI](./products/imei-validate.md) | `/v1/user/imei` | $0.001 per call |
| [ISBN](./products/isbn-validate.md) | `/v1/user/isbn` | $0.001 per call |

### Network & Finance

| Product | Endpoint | Price |
| --- | --- | --- |
| [SubnetCalc](./products/ip-subnet-calc.md) | `/v1/network/subnet` | $0.001 per call |
| [Password](./products/password-strength.md) | `/v1/network/password` | Free |

### Finance

| Product | Endpoint | Price |
| --- | --- | --- |
| [Currency](./products/currency-exchange.md) | `/v1/finance/exchange` | $0.005 per call |

### Text Processing

| Product | Endpoint | Price |
| --- | --- | --- |
| [Pinyin](./products/chinese-pinyin.md) | `/v1/text/pinyin` | $0.002 per call |
| [Sensitive](./products/sensitive-word.md) | `/v1/text/sensitive` | $0.001 per call |
| [LicensePlate](./products/license-plate-parse.md) | `/v1/text/license-plate` | $0.002 per call |
| [ExpressNo](./products/express-no-identify.md) | `/v1/text/express-no` | $0.001 per call |
| [TradSimp](./products/trad-simp-convert.md) | `/v1/text/trad-simp` | Free |

## Conventions

- `GET` with a query string and `POST` with a JSON body are both accepted; body wins on conflicts.
- Every response carries a `provider` field naming the upstream data source.
- Missing or malformed input returns `400 INVALID_INPUT`; failed upstream calls return `502` and are not billed.
- Cache hits are recorded in your call log but are never charged.
