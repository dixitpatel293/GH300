export var OrderStatus;
(function (OrderStatus) {
    OrderStatus["Pending"] = "pending";
    OrderStatus["Submitted"] = "submitted";
    OrderStatus["Processing"] = "processing";
    OrderStatus["Shipped"] = "shipped";
    OrderStatus["Delivered"] = "delivered";
    OrderStatus["Cancelled"] = "cancelled";
    OrderStatus["Returned"] = "returned";
    OrderStatus["Refunded"] = "refunded";
})(OrderStatus || (OrderStatus = {}));
export const orders = [
    { id: "order1", status: OrderStatus.Pending },
    { id: "order2", status: OrderStatus.Submitted },
    { id: "order3", status: OrderStatus.Shipped },
];
