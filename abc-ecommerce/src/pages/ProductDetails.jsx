// src/pages/ProductDetails.jsx
import { Outlet } from "react-router-dom";

function ProductDetails() {
  return (
    <div>
      <h1>Product Details Page</h1>
      {/* Nested routes render here */}
      <Outlet />
    </div>
  );
}

export default ProductDetails;
