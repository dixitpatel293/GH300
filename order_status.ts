export enum OrderStatus {
  Pending = "pending",
  Submitted = "submitted",
  Processing = "processing",
  Shipped = "shipped",
  Delivered = "delivered",
  Cancelled = "cancelled",
  Returned = "returned",
  Refunded = "refunded",
}

export interface Order {
  id: string;
  status: OrderStatus;
}

export const orders: Order[] = [
  { id: "order1", status: OrderStatus.Pending },
  { id: "order2", status: OrderStatus.Submitted },
  { id: "order3", status: OrderStatus.Shipped },
];