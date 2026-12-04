import { useContext, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { CartContext } from "../../context/cartContext";

export default function Checkout() {
  const { cartId } = useParams();
  const { cartId: contextCartId } = useContext(CartContext);
  const [loading, setLoading] = useState(false);

  const activeCartId = cartId || contextCartId;

  const validationSchema = Yup.object({
    details: Yup.string().required("العنوان بالتفصيل مطلوب"),
    phone: Yup.string()
      .matches(/^01[0125][0-9]{8}$/, "رقم موبايل مصري صحيح (11 رقم)")
      .required("رقم الهاتف مطلوب"),
    city: Yup.string().required("المدينة مطلوبة"),
  });

  async function handleCheckout(shippingAddress) {
    if (!activeCartId) {
      toast.error("لا توجد سلة نشطة لإتمام الدفع");
      return;
    }

    setLoading(true);
    try {
      const { data } = await axios.post(
        `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${activeCartId}?url=${encodeURIComponent(
          window.location.origin
        )}`,
        { shippingAddress },
        {
          headers: {
            token: localStorage.getItem("userToken"),
          },
        }
      );

      if (data?.status === "success" && data?.session?.url) {
        window.location.href = data.session.url;
      } else {
        toast.error("تعذر بدء جلسة الدفع");
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "حدث خطأ أثناء الدفع");
    } finally {
      setLoading(false);
    }
  }

  const formik = useFormik({
    initialValues: {
      details: "",
      phone: "",
      city: "",
    },
    validationSchema,
    onSubmit: handleCheckout,
  });

  return (
    <div className="w-75 mx-auto my-4">
      <h2 className="mb-4 text-success fw-bold">Checkout</h2>

      <form onSubmit={formik.handleSubmit}>
        <div className="mb-3">
          <label htmlFor="details" className="form-label">
            Address Details
          </label>
          <input
            id="details"
            name="details"
            type="text"
            className="form-control"
            value={formik.values.details}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.details && formik.errors.details && (
            <div className="text-danger small mt-1">{formik.errors.details}</div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="phone" className="form-label">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="form-control"
            value={formik.values.phone}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.phone && formik.errors.phone && (
            <div className="text-danger small mt-1">{formik.errors.phone}</div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="city" className="form-label">
            City
          </label>
          <input
            id="city"
            name="city"
            type="text"
            className="form-control"
            value={formik.values.city}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.city && formik.errors.city && (
            <div className="text-danger small mt-1">{formik.errors.city}</div>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn btn-success px-5"
        >
          {loading ? <i className="fas fa-spinner fa-spin"></i> : "Pay Now"}
        </button>
      </form>
    </div>
  );
}