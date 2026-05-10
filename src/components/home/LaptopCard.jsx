import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./LaptopCard.css";
import laptopImg from "../assets/image.png";

const LaptopCard = ({ laptops = [] }) => {
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  // fallback image
  const fallbackImage =
    "https://via.placeholder.com/300x200?text=Laptop";

  const scroll = (dir) => {
    if (!scrollRef.current) return;

    const amount = dir === "left" ? -300 : 300;

    scrollRef.current.scrollBy({
      left: amount,
      behavior: "smooth",
    });
  };

  const goToCheckout = (laptop, e) => {
    e.stopPropagation();

    navigate("/checkout", {
      state: { laptop },
    });
  };

  const handleDetails = (laptop) => {
    navigate(`/products/details/${laptop.product_id}`);
  };

  return (
    <div className="row-container">
      {/* LEFT */}
      <button
        className="nav-btn left"
        onClick={() => scroll("left")}
      >
        ‹
      </button>

      {/* ROW */}
      <div className="row" ref={scrollRef}>
        {laptops.map((lap) => {
          const price =
            lap.variants?.[0]?.price || 0;

          const image =
            lap.images?.[0] || fallbackImage;

          return (
            <div
              className="card clickable"
              key={lap.product_id}
              onClick={() => handleDetails(lap)}
            >
              <img
                src={laptopImg}
                alt={lap.title}
                className="card-img"
                onError={(e) => {
                  e.target.src = fallbackImage;
                }}
              />

              <div className="card-body">
                {/* TITLE */}
                <h3>{lap.title}</h3>

                {/* DESCRIPTION */}
                <p className="muted">
                  {lap.description}
                </p>

                {/* SPECS */}
                <div className="tags">
                  {lap.hl_cpu && (
                    <span>{lap.hl_cpu}</span>
                  )}

                  {lap.hl_ram && (
                    <span>{lap.hl_ram}</span>
                  )}

                  {lap.hl_ssd && (
                    <span>{lap.hl_ssd}</span>
                  )}
                </div>

                {/* PRICE */}
                <div className="card-bottom">
                  <span className="price">
                    {price.toLocaleString("vi-VN")}₫
                  </span>

                  <button
                    className="butt"
                    onClick={(e) =>
                      goToCheckout(lap, e)
                    }
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* RIGHT */}
      <button
        className="nav-btn right"
        onClick={() => scroll("right")}
      >
        ›
      </button>
    </div>
  );
};

export default LaptopCard;