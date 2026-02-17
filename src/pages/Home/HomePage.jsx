import React, { useEffect } from "react";
import Slider from "../../components/Slider/Slider";
import Category from "../../components/Category/Category";
import ProductList from "../../components/ProductList/ProductList";
import SingleCategory from "../../components/SingleCategory/SingleCategory";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "../../store/productSlice";
import {
  fetchCategories,
  fetchProductsByCategory,
} from "../../store/categorySlice";
import "./HomePage.scss";

const HomePage = () => {
  const dispatch = useDispatch();
  const { data: categories, status: categoryStatus } = useSelector(
    (state) => state.category
  );
  const { data: products, status: productStatus } = useSelector(
    (state) => state.product
  );
  const { catProductAll: productsByCategory, catProductAllStatus } =
    useSelector((state) => state.category);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());

    // Electronics & Gadgets
    dispatch(fetchProductsByCategory("smartphones", "all"));
    dispatch(fetchProductsByCategory("laptops", "all"));
    dispatch(fetchProductsByCategory("tablets", "all"));
    dispatch(fetchProductsByCategory("mobile-accessories", "all"));

    // Personal Care & Fashion
    dispatch(fetchProductsByCategory("beauty", "all"));
    dispatch(fetchProductsByCategory("fragrances", "all"));
    dispatch(fetchProductsByCategory("skin-care", "all"));
    dispatch(fetchProductsByCategory("tops", "all"));
    dispatch(fetchProductsByCategory("womens-dresses", "all"));
    dispatch(fetchProductsByCategory("womens-shoes", "all"));
    dispatch(fetchProductsByCategory("mens-shirts", "all"));
    dispatch(fetchProductsByCategory("mens-shoes", "all"));
    dispatch(fetchProductsByCategory("mens-watches", "all"));
    dispatch(fetchProductsByCategory("womens-watches", "all"));
    dispatch(fetchProductsByCategory("womens-bags", "all"));
    dispatch(fetchProductsByCategory("womens-jewellery", "all"));
    dispatch(fetchProductsByCategory("sunglasses", "all"));

    // Home & Lifestyle
    dispatch(fetchProductsByCategory("furniture", "all"));
    dispatch(fetchProductsByCategory("home-decoration", "all"));
    dispatch(fetchProductsByCategory("kitchen-accessories", "all"));
    dispatch(fetchProductsByCategory("groceries", "all"));

    // Vehicles & Sports
    dispatch(fetchProductsByCategory("motorcycle", "all"));
    dispatch(fetchProductsByCategory("vehicle", "all"));
    dispatch(fetchProductsByCategory("sports-accessories", "all"));

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  console.log("productsByCategory: ", productsByCategory);

  return (
    <div className="home-page">
      <Slider />
      <Category categories={categories} status={categoryStatus} />
      <ProductList products={products} status={productStatus} />

      {/* 🟢 HomePage.jsx mein sections ko aise render karein */}
      <div className="category-sections">
        {productsByCategory.length > 0 &&
          productsByCategory.map((catProducts, index) => (
            <SingleCategory
              key={index}
              products={catProducts}
              status={catProductAllStatus}
            />
          ))}
      </div>
    </div>
  );
};

export default HomePage;
