---
sidebar_label: Recover from a timeout
---
# Recover from a timeout

A timeout tells you the client stopped waiting. It tells you nothing about whether Dispatch saved the label. Treat the outcome as **unknown** until you recover the original result.

## Choose the next action

| What you received | What to do |
| --- | --- |
| No response | Retry once with the saved key and original order ID. |
| 201 or 200 | Store the label ID against the order. Stop retrying. |
| 400 | Check both fields against the [request rules](./reference.md). Correct the invalid field before resending. |
| 409 | Stop. Compare the current order with the order originally assigned to this key. |

If a second attempt times out, hold the print job. Give the warehouse operator the order ID and request key so they can check the shipment ledger before anyone issues another label.

## Resolve a key conflict

Suppose you created a label for order 4821, then changed the order to 4822 without changing the key. Dispatch returns `409 key_conflict` because that key already belongs to 4821.

- To recover the first label, restore **4821** and resend with the original key.
- To ship the second order, confirm it needs its own label. Send **4822** with a new key, such as `pack-4822-a`.

:::warning
A new key authorizes a new label, even for the same order. Changing the key after a timeout can create the duplicate you were trying to prevent.
:::
