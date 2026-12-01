# GH300 Utilities

Small examples in TypeScript and Python.

## Order status

`order_status.ts` defines the `OrderStatus` enum and an `Order` type. The current example orders are:

| Order | Status |
| --- | --- |
| order1 | Pending |
| order2 | Submitted |
| order3 | Shipped |

Available statuses are `Pending`, `Submitted`, `Processing`, `Shipped`, `Delivered`, `Cancelled`, `Returned`, and `Refunded`.

To type-check the TypeScript file, install Node.js and TypeScript, then run:

```sh
npm install --save-dev typescript
npx tsc --noEmit --target ES2020 --module commonjs order_status.ts
```

`order_status.js` is the JavaScript version of the order-status example.

## Python examples

Run the date conversion example:

```sh
python date_conversion.py
```

Run the addition example:

```sh
python scratch.py
```
