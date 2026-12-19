---
sidebar_label: POST /v1/labels
---
# POST /v1/labels

Creates one label per request key. This is the contract implemented by the [browser simulator](./start.mdx). There is no public HTTP endpoint.

## Request

```http
POST /v1/labels HTTP/1.1
Host: dispatch.example
Content-Type: application/json
Idempotency-Key: pack-4821-a

{"order_id":"4821"}
```

| Required input | Location | Accepted value |
| --- | --- | --- |
| Idempotency-Key | Header | 1–64 ASCII letters, digits, underscores or hyphens. Case-sensitive. |
| order_id | JSON body | String of 1–12 digits. Leading zeros are significant. |

The simulator supplies the method, path and content type. It validates the key first. Invalid requests consume no key.

## Responses

| HTTP status | Body example | Labels added |
| --- | --- | --- |
| 201 Created | `{"label_id":"lbl_001","order_id":"4821"}` | 1 |
| 200 OK | `{"label_id":"lbl_001","order_id":"4821"}` | 0 |
| 400 Bad Request | `{"error":"invalid_key"}` or `{"error":"invalid_order"}` | 0 |
| 409 Conflict | `{"error":"key_conflict"}` | 0 |

Keys last until you reset the simulator, leave the page or refresh. A dropped response hides the result from the client after processing. It is not an HTTP status.
