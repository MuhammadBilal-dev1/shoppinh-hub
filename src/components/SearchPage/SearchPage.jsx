import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchSearchProducts } from "../../store/productSlice";
import ProductList from "../ProductList/ProductList"; // Aapka purana component
import Loader from "../Loader/Loader";

const SearchPage = () => {
  const { searchTerm } = useParams();
  const dispatch = useDispatch();
  const { searchProducts, searchStatus } = useSelector(
    (state) => state.product
  );

  useEffect(() => {
    dispatch(fetchSearchProducts(searchTerm));
  }, [searchTerm, dispatch]);

  return (
    <main>
      <div className="search-content bg-whitesmoke">
        <div className="container">
          <div className="py-5">
            <div className="title-md">
              <h3>
                Search Results for:{" "}
                <span className="text-capitalize text-regal-blue">
                  {searchTerm}
                </span>
              </h3>
            </div>
            <br />
            {searchStatus === "loading" ? (
              <h4><Loader/></h4>
            ) : searchProducts.length > 0 ? (
              <ProductList products={searchProducts} />
            ) : (
              <div className="fw-5 text-danger py-5 text-center fs-20">
                No products found!
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default SearchPage;
