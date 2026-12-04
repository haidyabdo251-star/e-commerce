import { useContext, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { UserContext } from "../../context/userContext";
import { CartContext } from "../../context/cartContext";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();
  const { setUserToken } = useContext(UserContext);
  const { getLoggedUserCart } = useContext(CartContext);

  const validationSchema = Yup.object({
    email: Yup.string()
      .email("بريد إلكتروني غير صالح")
      .required("البريد الإلكتروني مطلوب"),
    password: Yup.string().required("كلمة المرور مطلوبة"),
  });

  async function handleLogin(values) {
    setLoading(true);
    setErrorMsg("");
    try {
      const { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/signin",
        values
      );
      if (data.message === "success") {
        localStorage.setItem("userToken", data.token);
        setUserToken(data.token);
        await getLoggedUserCart();
        toast.success("تم تسجيل الدخول بنجاح");
        navigate("/");
      }
    } catch (err) {
      setErrorMsg(
        err?.response?.data?.message || "البريد الإلكتروني أو كلمة المرور غير صحيحة"
      );
    } finally {
      setLoading(false);
    }
  }

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema,
    onSubmit: handleLogin,
  });

  return (
    <div className="w-75 mx-auto my-4">
      <h2 className="mb-4 text-success fw-bold">Login Now</h2>

      {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}

      <form onSubmit={formik.handleSubmit}>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className="form-control"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.email && formik.errors.email && (
            <div className="text-danger small mt-1">{formik.errors.email}</div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            className="form-control"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.password && formik.errors.password && (
            <div className="text-danger small mt-1">{formik.errors.password}</div>
          )}
        </div>

        <div className="d-flex align-items-center justify-content-between">
          <button
            type="submit"
            disabled={loading}
            className="btn btn-success px-4"
          >
            {loading ? <i className="fas fa-spinner fa-spin"></i> : "Login"}
          </button>

          <Link to="/register" className="text-decoration-none text-success">
            Don't have an account? Register
          </Link>
        </div>
      </form>
    </div>
  );
}