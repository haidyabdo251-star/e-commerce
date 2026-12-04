import { useEffect, useState } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import toast from "react-hot-toast";

export default function Allorders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  async function getUserOrders() {
    try {
      const token = localStorage.getItem("userToken");
      if (!token) {
        setLoading(false);
        return;
      }

      const decoded = jwtDecode(token);
      const userId = decoded?.id;

      if (!userId) {
        setLoading(false);
        return;
      }

      const { data } = await axios.get(
        `https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`
      );
      setOrders(Array.isArray(data) ? data : data?.data || []);
    } catch (err) {
      toast.error("تعذر تحميل الطلبات");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getUserOrders();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-5">
        <i className="fas fa-spinner fa-spin fa-3x text-success"></i>
      </div>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="text-center my-5 p-5 bg-light rounded">
        <h4 className="text-muted">لا توجد طلبات مسجلة حتى الآن</h4>
      </div>
    );
  }

  return (
    <div className="my-4">
      <h2 className="mb-4 text-success fw-bold">All Orders</h2>
      <div className="row g-4">
        {orders.map((order) => (
          <div key={order._id} className="col-12">
            <div className="card shadow-sm border-0 p-3">
              <div className="d-flex flex-wrap justify-content-between align-items-center border-bottom pb-2 mb-3">
                <div>
                  <span className="fw-bold">Order ID: #{order.id || order._id}</span>
                  <div className="small text-muted">
                    Payment Method: {order.paymentMethodType}
                  </div>
                </div>
                <div className="text-end">
                  <span className="badge bg-success me-2">
                    {order.isPaid ? "Paid" : "Unpaid"}
                  </span>
                  <span className="badge bg-secondary">
                    {order.isDelivered ? "Delivered" : "In Progress"}
                  </span>
                  <div className="fw-bold text-success mt-1">
                    Total: {order.totalOrderPrice} EGP
                  </div>
                </div>
              </div>

              <div className="row g-3">
                {order.cartItems?.map((item) => (
                  <div key={item._id} className="col-6 col-md-3">
                    <div className="border rounded p-2 h-100 text-center">
                      <img
                        src={item.product?.imageCover}
                        alt={item.product?.title}
                        className="img-fluid mb-2"
                        style={{ height: "90px", objectFit: "contain" }}
                      />
                      <div className="small fw-semibold">
                        {item.product?.title?.split(" ").slice(0, 2).join(" ")}
                      </div>
                      <div className="small text-muted">
                        Qty: {item.count} × {item.price} EGP
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}