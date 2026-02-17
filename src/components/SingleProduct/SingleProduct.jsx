import React, { useState, useMemo } from "react"; // useMemo add kiya hai
import "./SingleProduct.scss";
import { useSelector, useDispatch } from "react-redux";
import { setIsModalVisible } from "../../store/modalSlice";
import { addToCart } from "../../store/cartSlice";
import { useNavigate } from "react-router-dom";
import { formatPrice } from "../../utils/helpers";

const SingleProduct = ({ product }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);

  // 🟢 CLEAN LOGIC: DummyJSON ke liye extra filtering ki zaroorat nahi
  const singleData = useMemo(() => {
    if (Array.isArray(product)) {
      // Agar array hai (category view se), to pehla item utha lo
      return product[0];
    }
    // Agar direct object hai (modal view se), to wahi use karo
    return product;
  }, [product]);

  const addToCartHandler = (data) => {
    dispatch(addToCart({ ...data, quantity: qty }));
    dispatch(setIsModalVisible(false)); // Add hone ke baad modal band ho jaye
  };

  // console.log(singleData?.images?.[0]);
  

  if (!singleData) return null;

  return (
    <div
      className="overlay-bg"
      onClick={(e) =>
        e.target.classList.contains("overlay-bg") &&
        dispatch(setIsModalVisible(false))
      }
    >
      <div className="product-details-modal bg-white">
        <button
          type="button"
          className="modal-close-btn"
          onClick={() => dispatch(setIsModalVisible(false))}
        >
          <i className="fas fa-times"></i>
        </button>
        <div className="details-content grid">
          <div className="details-right">
            <div className="details-img">
              {/* 🟢 DummyJSON ki image access karne ka sahi tarika */}
              <img
                src={singleData?.images?.[0] || singleData?.thumbnail}
                alt={singleData?.title}
              />
            </div>
          </div>
          <div className="details-left">
            <div className="details-info">
              <h3 className="title text-regal-blue fs-22 fw-5">
                {singleData?.title}
              </h3>
              <p className="description text-pine-green">
                {singleData?.description}
              </p>
              <div className="price fw-7 fs-24">
                Price: {formatPrice(singleData?.price)}
              </div>
              {/* Qty aur Add to Cart section same rahega... */}
              <button
                type="button"
                className="btn-primary add-to-cart-btn"
                onClick={() => addToCartHandler(singleData)}
              >
                <span className="btn-text">Add To Cart</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;
