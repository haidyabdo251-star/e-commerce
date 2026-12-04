import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Slider from "react-slick";
import toast from "react-hot-toast";
import { CartContext } from "../../context/cartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const { addToCart } = useContext(CartContext);

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  async function getProductDetails() {
    try {
      const { data } = await axios.get(
        `https://ecommerce.routemisr.com/api/v1/products/${id}`
      );
      setProduct(data?.data || null);
    } catch (err) {
      toast.error("تعذر تحميل تفاصيل المنتج");
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd() {
    if (!product?._id) return;
    setAdding(true);
    const res = await addToCart(product._id);
    setAdding(false);
    if (res?.data?.status === "success") {
      toast.success("تمت إضافة المنتج إلى السلة");
    } else {
      toast.error("تأكد من تسجيل الدخول أولاً");
    }
  }

  useEffect(() => {
    getProductDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-5">
        <i className="fas fa-spinner fa-spin fa-3x text-success"></i>
      </div>
    );
  }

  if (!product) {
    return <div className="alert alert-warning my-4">المنتج غير موجود</div>;
  }

  const images =
    product.images && product.images.length > 0
      ? product.images
      : [product.imageCover];

  return (
    <div className="row align-items-center g-4 my-4">
      <div className="col-md-4">
        <Slider {...sliderSettings}>
          {images.map((img, index) => (
            <div key={index}>
              <img
                src={img}
                alt={product.title}
                className="w-100 rounded"
                style={{ maxHeight: "360px", objectFit: "contain" }}
              />
            </div>
          ))}
        </Slider>
      </div>

      <div className="col-md-8">
        <h3 className="fw-bold">{product.title}</h3>
        <p className="text-muted mt-2">{product.description}</p>
        <span className="badge bg-light text-success border mb-3">
          {product.category?.name}
        </span>

        <div className="d-flex justify-content-between align-items-center my-3">
          <h5 className="fw-bold text-success mb-0">{product.price} EGP</h5>
          <span>
            <i className="fas fa-star text-warning me-1"></i>
            {product.ratingsAverage}
          </span>
        </div>

        <button
          onClick={handleAdd}
          disabled={adding}
          className="btn btn-success w-100 py-2"
        >
          {adding ? (
            <i className="fas fa-spinner fa-spin"></i>
          ) : (
            "+ Add to Cart"
          )}
        </button>
      </div>
    </div>
  );
}