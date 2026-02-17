import React, { useEffect } from "react";
import "./CategoryPage.scss";
import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchProductsByCategory } from "../../store/categorySlice";
import SingleCategory from "../../components/SingleCategory/SingleCategory";
import Loader from "../../components/Loader/Loader";

function CategoryPage() {
  const { categoryId } = useParams(); 
  const dispatch = useDispatch();
  
  // Redux state se data nikalna
  const { catProductSingle, catProductSingleStatus } = useSelector((state) => state.category);

  useEffect(() => {
    if (categoryId) {
      dispatch(fetchProductsByCategory(categoryId, "single"));
    }
  }, [dispatch, categoryId]);

  console.log("catProducts: ", catProductSingle);
  

  return (
    <div className="category-page">
      <div className="container">
        {/* Breadcrumb Section */}
        <div className="breadcrumb py-3">
          <span className="text-regal-blue fw-5">Home / </span>
          <span className="text-gold text-uppercase fw-6">
            {categoryId ? categoryId.replace("-", " ") : "Category"}
          </span>
        </div>

        {/* 🟢 Data handling logic */}
        {catProductSingleStatus === "loading" ? (
          <Loader />
        ) : catProductSingle && catProductSingle.length > 0 ? (
          <SingleCategory products={catProductSingle} status={catProductSingleStatus} />
        ) : (
          <div className="no-products py-5 text-center">
            <h3>No products found in this category.</h3>
          </div>
        )}
      </div>
    </div>
  );
}

export default CategoryPage;