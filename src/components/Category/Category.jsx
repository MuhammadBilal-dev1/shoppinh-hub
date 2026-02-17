import React from "react";
import "./Category.scss";
import { STATUS } from "../../utils/status";
import { Link } from "react-router-dom";
import Error from "../Error/Error";
import Loader from "../Loader/Loader";

const Category = ({ categories, status }) => {
  if (status === STATUS.ERROR) return <Error />;
  if (status === STATUS.LOADING) return <Loader />;

  return (
    <section className="categories py-5 bg-ghost-white" id="categories">
      <div className="container">
        <div className="categories-content">
          <div className="section-title">
            <h3 className="text-upper fw-7 text-regal-blue ls-1">Category</h3>
          </div>

          <div className="category-items grid">
            {categories &&
              categories.map((category) => (
                <Link
                  to={`category/${category.slug}`}
                  key={category.id}
                  className="category-item-link"
                >
                  <div className="category-item">
                    <div className="category-item-img">
                      <img src={category.image} alt={category.name} />
                      {/* Overlay name taake image ke upar text pyara lage */}
                      <div className="category-item-name">
                        <h6 className="fs-16 text-capitalize">
                          {category.name}
                        </h6>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Category;
