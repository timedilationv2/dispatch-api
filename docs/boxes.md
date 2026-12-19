# Pack one order in two boxes

Order 4821 contains a monitor and a stand. They ship separately. Each box needs a distinct label, even though both belong to the same order.

## Assign the keys

Use the [simulator](./start.mdx) in a second tab so you can keep these instructions open. Select **Reset** once before starting. Keep the order ID set to **4821** throughout.

| Step | Idempotency-Key | Expected result | Stored labels |
| --- | --- | --- | --- |
| Send the monitor request | `pack-4821-a` | 201 · lbl_001 | 1 |
| Retry the monitor request | `pack-4821-a` | 200 · lbl_001 | 1 |
| Send the stand request | `pack-4821-b` | 201 · lbl_002 | 2 |

Record each label ID with its box. If the stand request times out, retry with **pack-4821-b**. Reusing the monitor key would return a valid label for the wrong box.

## If the printer jams

Check which box failed to print. In a warehouse system, retrieve that box’s existing label and reprint it. Dispatch simulates label creation only. It cannot print, cancel or refund labels.

## If you created a duplicate

Stop sending requests. In the simulator, reset and repeat the steps above. In a live system, hold the parcel and give the shipping team both label IDs to reconcile with the carrier. Clearing a local record cannot cancel a booking.