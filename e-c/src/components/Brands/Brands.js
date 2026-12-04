import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ThreeDots } from "react-loader-spinner";

export default function Brands() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  async function getBrands() {
    try {
      setLoading(true);
      const { data } = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/brands"
      );
      setBrands(data?.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getBrands();
  }, []);

  return (
    <div className="container my-4">
      <h2 className="text-center text-success fw-bold mb-4">Brands</h2>

      {loading ? (
        <div className="d-flex justify-content-center my-5">
          <ThreeDots
            height="60"
            width="60"
            color="#198754"
            ariaLabel="three-dots-loading"
            visible={true}
          />
        </div>
      ) : (
        <div className="row g-3">
          {brands.map((brand) => (
            <div key={brand._id} className="col-6 col-md-4 col-lg-3">
              <div
                role="button"
                tabIndex={0}
                onClick={() => navigate(`/brands/${brand._id}`)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") navigate(`/brands/${brand._id}`);
                }}
                className="card h-100 text-center p-3 shadow-sm"
                style={{ cursor: "pointer" }}
              >
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="card-img-top mx-auto mb-2"
                  style={{ height: "120px", objectFit: "contain" }}
                />
                <div className="card-body p-1">
                  <h6 className="card-title fw-semibold mb-0">{brand.name}</h6>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}