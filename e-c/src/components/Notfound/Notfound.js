import { Link } from "react-router-dom";

export default function Notfound() {
  return (
    <div className="text-center my-5 p-5 bg-light rounded shadow-sm">
      <h1 className="display-3 fw-bold text-success">404</h1>
      <h4 className="mb-3">Page Not Found</h4>
      <p className="text-muted mb-4">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link to="/" className="btn btn-success px-4">
        Back to Home
      </Link>
    </div>
  );
}