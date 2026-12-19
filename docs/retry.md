---
sidebar_label: Recover from a timeout
---
# Recover from a timeout

Treat a timed-out label purchase as **unresolved**. Keep the intended carton, order ID, original request and key together. Don’t mark the carton ready to ship until you have a label ID for that carton.

## Choose the next action

| What you know | Next action |
| --- | --- |
| You found a label for the intended carton. | Retrieve it. If printing is the only problem, reprint it. Don’t buy a new label. |
| No label is confirmed, but the provider documents replay for this key and request, and the key is still valid. | Retry with the **same key and request**, within the provider’s limits. Check the returned label before closing the job. |
| You can’t confirm the outcome, and a safe replay isn’t available. | **Stop.** Hold the print job. Give the operator the carton, order ID, original key, and last error. Don’t make another purchase. |

If the provider can look up the purchase, check there first. Match the result to the carton, not just the order. A missing or ambiguous result doesn’t establish that no label was created.

> **Example handoff:** Carton A, order 4821. The label request timed out, and I couldn’t confirm a label. I didn’t place another purchase. Check the original request `pack-4821-a` before buying a label.

## Read the result in Dispatch

In the [Dispatch simulator](./start.mdx), you can replay the same key and order while the page’s records still exist. If a second attempt gives you no response, stop rather than switching keys.

| Result | What to do |
| --- | --- |
| `201 Created` or `200 OK` | Verify the returned order and record the label ID for the intended carton. Stop retrying. |
| `400 Bad Request` | In Dispatch, invalid requests don’t save a label or consume the key. Check the [request rules](./reference.md) and correct the invalid field. |
| `409 Conflict` | The key is already associated with a different order. Stop and compare the current request with the recorded original. |

For example, after creating a label for `4821`, changing only the order to `4822` returns `409 key_conflict`. Restore `4821` and use the original key to recover that label. Use a new key for `4822` only if you’ve confirmed it’s a separate purchase.

[See the timeout and retry side by side](https://timedilationv2.github.io/dispatch-api/walkthrough/) · [Verify label handling](./testing.md)
