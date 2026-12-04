import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { CartContext } from "../../context/cartContext";

export default function Carts() {
  const [cartDetails, setCartDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const {
    cartId,
    getLoggedUserCart,
    updateCartItemCount,
    deleteProductFromCart,
    clearCart,
  } = useContext(CartContext);

  async function fetchCart() {
    setLoading(true);
    const res = await getLoggedUserCart();
    if (res?.data?.status === "success") {
      setCartDetails(res.data.data);
    } else {
      setCartDetails(null);
    }
    setLoading(false);
  }

  async function handleUpdateCount(productId, count) {
    if (count < 1) {
      await handleDelete(productId);
      return;
    }
    setUpdatingId(productId);
    const res = await updateCartItemCount(productId, count);
    setUpdatingId(null);
    if (res?.data?.status === "success") {
      setCartDetails(res.data.data);
      toast.success("تم تحديث الكمية");
    }
  }

  async function handleDelete(productId) {
    setUpdatingId(productId);
    const res = await deleteProductFromCart(productId);
    setUpdatingId(null);
    if (res?.data?.status === "success") {
      setCartDetails(res.data.data);
      toast.success("تم حذف المنتج من السلة");
    }
  }

  async function handleClear() {
    setLoading(true);
    const res = await clearCart();
    if (res?.data?.message === "success") {
      setCartDetails(null);
      toast.success("تم تفريغ السلة");
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchCart();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-5">
        <i className="fas fa-spinner fa-spin fa-3x text-success"></i>
      </div>
    );
  }

  if (!cartDetails || !cartDetails.products || cartDetails.products.length === 0) {
    return (
      <div className="text-center my-5 p-5 bg-light rounded">
        <h3 className="text-muted mb-3">السلة فارغة حالياً</h3>
        <Link to="/" className="btn btn-success">
          تصفح المنتجات
        </Link>
      </div>
    );
  }

  const activeCartId = cartDetails._id || cartId;

  return (
    <div className="bg-light p-4 rounded shadow-sm my-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold text-success mb-1">Shopping Cart</h2>
          <p className="mb-0 fw-semibold">
            Total Cart Price:{" "}
            <span className="text-success">{cartDetails.totalCartPrice} EGP</span>
          </p>
        </div>
        <button onClick={handleClear} className="btn btn-outline-danger btn-sm">
          Clear Cart
        </button>
      </div>

      {cartDetails.products.map((item) => (
        <div
          key={item._id}
          className="row align-items-center border-bottom py-3 g-3"
        >
          <div className="col-3 col-md-2">
            <img
              src={item.product?.imageCover}
              alt={item.product?.title}
              className="img-fluid rounded"
              style={{ maxHeight: "100px", objectFit: "contain" }}
            />
          </div>
          <div className="col-9 col-md-6">
            <h6 className="fw-bold mb-1">{item.product?.title}</h6>
            <p className="text-success fw-semibold mb-1">{item.price} EGP</p>
            <button
              onClick={() => handleDelete(item.product?._id)}
              disabled={updatingId === item.product?._id}
              className="btn btn-link text-danger p-0 text-decoration-none small"
            >
              <i className="fas fa-trash me-1"></i>Remove
            </button>
          </div>
          <div className="col-12 col-md-4 d-flex justify-content-md-end align-items-center gap-2">
            <button
              onClick={() => handleUpdateCount(item.product?._id, item.count + 1)}
              disabled={updatingId === item.product?._id}
              className="btn btn-outline-success btn-sm"
            >
              +
            </button>
            <span className="fw-bold px-2">{item.count}</span>
            <button
              onClick={() => handleUpdateCount(item.product?._id, item.count - 1)}
              disabled={updatingId === item.product?._id}
              className="btn btn-outline-success btn-sm"
            >
              -
            </button>
          </div>
        </div>
      ))}

      <div className="mt-4 text-end">
        <Link to={`/checkout/${activeCartId}`} className="btn btn-success px-5">
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}