import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Register() {
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const validationSchema = Yup.object({
    name: Yup.string().min(3, "الاسم 3 حروف على الأقل").required("الاسم مطلوب"),
    email: Yup.string().email("بريد إلكتروني غير صالح").required("البريد الإلكتروني مطلوب"),
    password: Yup.string()
      .matches(/^[A-Z][a-z0-9]{5,10}$/, "الباسورد لازم يبدأ بحرف كابتل وبعده حروف وأرقام (6-11)")
      .required("كلمة المرور مطلوبة"),
    rePassword: Yup.string()
      .oneOf([Yup.ref("password")], "كلمة المرور غير متطابقة")
      .required("تأكيد كلمة المرور مطلوب"),
    phone: Yup.string()
      .matches(/^01[0125][0-9]{8}$/, "رقم موبايل مصري صحيح (11 رقم)")
      .required("رقم الهاتف مطلوب"),
  });

  async function handleRegister(values) {
    setLoading(true);
    setErrorMsg("");
    try {
      const { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/signup",
        values
      );
      if (data.message === "success") {
        toast.success("تم إنشاء الحساب بنجاح");
        navigate("/login");
      }
    } catch (err) {
      setErrorMsg(err?.response?.data?.message || "حدث خطأ أثناء التسجيل");
    } finally {
      setLoading(false);
    }
  }

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
    validationSchema,
    onSubmit: handleRegister,
  });

  return (
    <div className="w-75 mx-auto my-4">
      <h2 className="mb-4 text-success fw-bold">Register Now</h2>

      {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}

      <form onSubmit={formik.handleSubmit}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            className="form-control"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.name && formik.errors.name && (
            <div className="text-danger small mt-1">{formik.errors.name}</div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email</label>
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
          <label htmlFor="password" className="form-label">Password</label>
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

        <div className="mb-3">
          <label htmlFor="rePassword" className="form-label">Re-Password</label>
          <input
            id="rePassword"
            name="rePassword"
            type="password"
            className="form-control"
            value={formik.values.rePassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.rePassword && formik.errors.rePassword && (
            <div className="text-danger small mt-1">{formik.errors.rePassword}</div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="phone" className="form-label">Phone</label>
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

        <button
          type="submit"
          disabled={loading}
          className="btn btn-success px-4"
        >
          {loading ? <i className="fas fa-spinner fa-spin"></i> : "Register"}
        </button>
      </form>
    </div>
  );
}