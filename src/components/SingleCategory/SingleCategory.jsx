import React from "react";
import "./SingleCategory.scss";
import { useDispatch, useSelector } from "react-redux";
import SingleProduct from "../SingleProduct/SingleProduct";
import Loader from "../Loader/Loader";
import Error from "../Error/Error"; // Error component add kiya
import { STATUS } from "../../utils/status";
import { formatPrice } from "../../utils/helpers";
import { setIsModalVisible, setModalData } from "../../store/modalSlice";

function SingleCategory({ products, status }) {
  const dispatch = useDispatch();
  const { isModalVisible, data: modalData } = useSelector((state) => state.modal);

  // console.log("SingleCategory: ", products);
  

  const viewModalHandler = (data) => {
    dispatch(setModalData(data));
    dispatch(setIsModalVisible(true));
  }

  if (status === STATUS.ERROR) return <Error />;
  if (status === STATUS.LOADING) return <Loader />;
  if (!products || products.length === 0) return null;

  return (
    <section className="cat-single py-5 bg-ghost-white">
      {isModalVisible && <SingleProduct product={modalData} />}
      
      <div className="container">
        <div className="cat-single-content">
          <div className="section-title">
            <h3 className="text-uppercase fw-7 text-regal-blue ls-1">
              {/* 🟢 DummyJSON mein category string hoti hai */}
              {typeof products[0].category === 'string' ? products[0].category : products[0].category.name}
            </h3>
          </div>
          <div className="product-items grid">
            {products.map((product) => (
              <div className="product-item bg-white" key={product.id} onClick={() => viewModalHandler(product)}>
                <div className="product-item-img">
                  <img src={product.images[0]} alt={product.title} />
                  <div className="product-item-cat text-white fs-13 text-uppercase bg-gold fw-6">
                    {/* 🟢 Category handle logic */}
                    {typeof product.category === 'string' ? product.category : product.category.name}
                  </div>
                </div>
                <div className="product-item-body">
                  <h6 className="product-item-title text-pine-green fw-4 fs-15">
                    {product.title}
                  </h6>
                  <div className="product-item-price text-regal-blue fw-7 fs-18">
                    {formatPrice(product.price)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SingleCategory;