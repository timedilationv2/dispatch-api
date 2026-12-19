# Verify label handling

Use this checklist after changing the request logic. Start each group with **Reset** in the [simulator](./start.mdx). Within a group, keep the records between steps.

## Validation

| Key | Order | Expected response |
| --- | --- | --- |
| Leave blank | 4821 | 400 · invalid_key |
| pack-4821-a | 48A1 | 400 · invalid_order |
| pack-4821-a | 4821 | 201 · lbl_001 |

Only the last request should change the counter. If both fields are invalid, fix the key first and send again to check the order.

## Identity

1. Send the defaults. Expect 201.
2. Change only the order to `04821`. Expect 409. The leading zero changes the identifier.
3. Restore `4821`. Expect 200 and the original ID.
4. Change only the key to `Pack-4821-a`. Expect 201 and a second label. Key matching is case-sensitive.

## Lost response

Check **Drop next response** and send the defaults. Expect a timeout, one stored label and an unchecked box. Send again. Expect 200 with one stored label. A second 201 suggests that the key changed or the records were cleared.

## Before enabling retries in an integration

The browser simulator can demonstrate a dropped response and a successful replay. The following checks are for an integration test with a provider stub or sandbox, not additional tests that Dispatch already runs.

| Inject this failure | Pass condition |
| --- | --- |
| The provider creates the label but the response never arrives. | When replay is documented and still valid, the app uses the same key and request, records the original label, and creates no second purchase. |
| The purchase times out, lookup is unavailable, and replay is not guaranteed. | No second purchase request. The carton remains unresolved. The operator sees the original request reference and no success claim. |
| The label is confirmed but printing fails. | The app retrieves or reprints the original label without submitting another purchase. |

Check both the outbound requests and the operator’s status message. A correct status message alone doesn’t prove the app avoided a duplicate purchase.

## Automated checks

Follow [local setup](./setup.md) and run `npm test`. The tests exercise the model and examples. The checkbox and counter are browser controls, so verify those manually before release.