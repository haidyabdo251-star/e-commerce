import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { CartContext } from "../../context/cartContext";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addingId, setAddingId] = useState(null);
  const { addToCart } = useContext(CartContext);

  async function getProducts() {
    try {
      const { data } = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/products"
      );
      setProducts(data?.data || []);
    } catch (err) {
      toast.error("تعذر تحميل المنتجات");
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd(productId) {
    setAddingId(productId);
    const res = await addToCart(productId);
    setAddingId(null);
    if (res?.data?.status === "success") {
      toast.success("تمت إضافة المنتج إلى السلة");
    } else {
      toast.error("تأكد من تسجيل الدخول أولاً");
    }
  }

  useEffect(() => {
    getProducts();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-5">
        <i className="fas fa-spinner fa-spin fa-3x text-success"></i>
      </div>
    );
  }

  return (
    <div className="row g-4 my-2">
      {products.map((product) => (
        <div key={product._id} className="col-12 col-sm-6 col-md-4 col-lg-3">
          <div className="card h-100 shadow-sm border-0">
            <Link
              to={`/productDetails/${product._id}`}
              className="text-decoration-none text-dark"
            >
              <img
                src={product.imageCover}
                alt={product.title}
                className="card-img-top p-3"
                style={{ height: "240px", objectFit: "contain" }}
              />
              <div className="card-body pb-2">
                <span className="text-success small fw-semibold">
                  {product.category?.name}
                </span>
                <h6 className="card-title mt-1 fw-bold">
                  {product.title.split(" ").slice(0, 2).join(" ")}
                </h6>
                <div className="d-flex justify-content-between align-items-center mt-2">
                  <span className="fw-semibold">{product.price} EGP</span>
                  <span>
                    <i className="fas fa-star text-warning me-1"></i>
                    {product.ratingsAverage}
                  </span>
                </div>
              </div>
            </Link>
            <div className="card-footer bg-transparent border-0 pt-0 pb-3">
              <button
                onClick={() => handleAdd(product._id)}
                disabled={addingId === product._id}
                className="btn btn-success w-100"
              >
                {addingId === product._id ? (
                  <i className="fas fa-spinner fa-spin"></i>
                ) : (
                  "+ Add to Cart"
                )}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}