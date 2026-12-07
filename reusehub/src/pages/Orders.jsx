
import React from "react";

function Orders() {

  const orders = [
    {
      id: "ORD001",
      product: "Wooden Study Table",
      price: 1500,
      status: "Delivered"
    },
    {
      id: "ORD002",
      product: "Second Hand Bicycle",
      price: 2500,
      status: "Processing"
    },
    {
      id: "ORD003",
      product: "Reusable Shopping Bag",
      price: 150,
      status: "Shipped"
    }
  ];

  return (
    <div className="orders-page">
      <header className="page-heading">
        <div><span className="eyebrow">Purchases</span><h1>My orders</h1><p>Track and manage your marketplace purchases.</p></div>
      </header>

      <div className="orders-table surface-card">

        <table className="w-full text-left">

          <thead className="bg-green-50">
            <tr>
              <th className="p-4">Order ID</th>
              <th className="p-4">Product</th>
              <th className="p-4">Price</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-t">

                <td className="p-4 font-medium">
                  {order.id}
                </td>

                <td className="p-4">
                  {order.product}
                </td>

                <td className="p-4">
                  ₹{order.price}
                </td>

                <td className="p-4">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                    {order.status}
                  </span>
                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>
    </div>
  );
}

export default Orders;
