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

## Automated checks

Follow [local setup](./setup.md) and run `npm test`. The tests exercise the model and examples. The checkbox and counter are browser controls, so verify those manually before release.