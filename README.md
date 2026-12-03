# Lumen Logistics Order Lifecycle

> **Draft guidance:** The rules and diagrams below are proposed starter guidance for review. They are not approved Lumen Logistics policy, legal advice, or a description of integrations already deployed..

## Purpose and scope

This repository is a small reference for logistics order-status concepts. The TypeScript example defines order statuses and three sample orders; it is not a production order-management or warehouse system. The diagrams describe a proposed system at a conceptual level.

## Proposed order-handling rules

1. Assign each order a unique, stable ID. Do not reuse an ID for another order.
2. Use the status names and lowercase values defined in `order_status.ts` as the canonical labels in this example.
3. Set an order to `Submitted` only after it has passed the agreed order-validation and acceptance checks.
4. Set an order to `Processing` when fulfillment work has actually started.
5. Set an order to `Shipped` only after carrier handoff is confirmed. A production workflow should also record the carrier and tracking reference.
6. Set an order to `Delivered` only when delivery is confirmed by an agreed proof-of-delivery source.
7. Cancel before carrier handoff only after fulfillment has confirmed the shipment can be stopped. After handoff, handle the shipment through the applicable return or exception process rather than marking it cancelled.
8. Treat `Returned` and `Refunded` as distinct outcomes. Record return receipt and refund authorization/transaction details in the production system; the example status field alone cannot hold those details.
9. Keep an auditable history of status changes, including the time, source, and responsible system or operator. Make repeated event processing safe so duplicate carrier updates do not cause duplicate business actions.
10. Define and approve exception handling, customer communications, retention periods, and operational service targets before using these rules in production.

These are recommendations only. Confirm them with Lumen Logistics operations and compliance owners before treating them as company standards.

## Status reference

| Status | Example meaning |
| --- | --- |
| `Pending` | Order exists but has not been submitted for fulfillment. |
| `Submitted` | Order has been accepted for processing. |
| `Processing` | Fulfillment work has started. |
| `Shipped` | Carrier handoff has been confirmed. |
| `Delivered` | Delivery has been confirmed. |
| `Cancelled` | Order was stopped before carrier handoff. |
| `Returned` | A return was accepted or received. |
| `Refunded` | A refund was authorized or issued. |

The current TypeScript example does not validate permitted transitions or store timestamps, tracking references, return details, or audit history.

## Conceptual system wiring

This integration diagram is a proposal, not a wiring specification for deployed services:

```mermaid
flowchart LR
    OMS["Order entry / OMS"] -->|"accepted order"| Status["Order-status component"]
    Status -->|"release for fulfillment"| WMS["Warehouse / WMS"]
    WMS -->|"shipment and handoff"| CarrierAdapter["Carrier integration"]
    CarrierAdapter -->|"manifest"| Carrier["Carrier network"]
    Carrier -->|"tracking and delivery events"| CarrierAdapter
    CarrierAdapter -->|"verified shipment events"| Status
    Status -->|"status-change record"| Audit["Order event history"]
    Status -->|"current status"| OMS
```

## Order lifecycle flowchart

This proposed flow is illustrative; the code currently defines statuses but does not enforce these transitions.

```mermaid
flowchart TD
    A["Pending"] -->|"validated and accepted"| B["Submitted"]
    B -->|"fulfillment starts"| C["Processing"]
    C -->|"carrier handoff confirmed"| D["Shipped"]
    D -->|"delivery confirmed"| E["Delivered"]
    A -->|"stop confirmed before handoff"| F["Cancelled"]
    B -->|"stop confirmed before handoff"| F
    C -->|"stop confirmed before handoff"| F
    E -->|"return accepted or received"| G["Returned"]
    G -->|"refund authorized or issued"| H["Refunded"]
```

## Logistics process block diagram

```text
+-------------------+     +----------------------+     +------------------+
| Order intake      | --> | Validation and      | --> | Warehouse        |
| OMS / customer    |     | order acceptance     |     | fulfillment      |
+-------------------+     +----------------------+     +--------+---------+
                                                               |
                                                               v
+-------------------+     +----------------------+     +------------------+
| Order history and | <-- | Order-status         | <-- | Carrier handoff  |
| customer updates  |     | tracking             |     | and tracking     |
+-------------------+     +----------------------+     +------------------+
```

## TypeScript example

`order_status.ts` defines the status enum, the `Order` type, and sample orders. With Node.js and npm installed, type-check it with:

```sh
npm install --save-dev typescript
npx tsc --noEmit --target ES2020 --module commonjs order_status.ts
```

`order_status.js` is the JavaScript version of the order-status example.

## Python examples

Run the date-conversion example:

```sh
python date_conversion.py
```

Run the addition example:

```sh
python scratch.py
```
