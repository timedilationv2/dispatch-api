---
sidebar_label: Design a retry policy
---
# Design a retry policy

An order can fill two boxes. A warehouse needs two labels for those boxes, but it needs only one label when a worker clicks twice. The order ID alone cannot distinguish those cases.

Assign a key to each **intended label**. Reusing that key produces the same effect on the server, even when the response changes from 201 to 200. This property is called *idempotency*.

| Order | Box | Key | Result |
| --- | --- | --- | --- |
| 4821 | A | pack-4821-a | First label |
| 4821 | A, retry | pack-4821-a | First label again |
| 4821 | B | pack-4821-b | Second label |

## Moving beyond the simulator

The demo processes one click at a time in memory. A production service needs to handle simultaneous requests and survive restarts.

- **Client** — Save the key and payload with the print job before sending. Restore both if the worker restarts.
- **Server** — Reserve the key atomically per customer. Compare the full payload on retries and return the stored result once available.
- **Carrier integration** — If the carrier accepts a booking before your database saves its ID, reconcile with the carrier before issuing another booking.
- **Retention** — Document when keys expire. Once a key expires, check the shipment ledger before resending.

Finally, separate booking from printing. A paper jam calls for a reprint of the existing label. Creating another shipment won't fix the printer.
