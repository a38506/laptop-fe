import { useEffect, useState } from "react";
import API from "../../api/axios";
import { useNavigate } from "react-router-dom";
import "./HeroBanner.css";

// ảnh mặc định
import laptopImg from "../assets/image.png";

const quotes = [
  "Sức mạnh cho mọi ý tưởng của bạn.",
  "Hiệu năng cao với mức giá hợp lý.",
  "Nâng cấp công việc của bạn ngay hôm nay.",
  "Laptop chất lượng cho mọi nhu cầu.",
];

const HeroBanner = () => {
  const navigate = useNavigate();

  const [laptop, setLaptop] = useState(null);
  const [quoteIndex, setQuoteIndex] = useState(0);

  // 🔥 Lấy sản phẩm nổi bật
  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await API.get("/products");

        const products = res.data.products || [];

        if (products.length > 0) {
          const randomLaptop =
            products[
              Math.floor(Math.random() * products.length)
            ];

          setLaptop(randomLaptop);
        }
      } catch (error) {
        console.error(
          "Lỗi khi lấy sản phẩm nổi bật:",
          error
        );
      }
    };

    fetchFeatured();
  }, []);

  // 🔥 Chạy quote tự động
  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex(
        (prev) => (prev + 1) % quotes.length
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  if (!laptop) {
    return (
      <div className="hero-loading">
        Đang tải sản phẩm nổi bật...
      </div>
    );
  }

  // giá
  const price =
    laptop.variants?.[0]?.price || 0;

  // ảnh
  const image =
    laptop.images?.[0] || laptopImg;

  const handleBuyNow = () => {
    navigate("/checkout", {
      state: { laptop },
    });
  };

  const handleDetails = () => {
    navigate(
      `/products/details/${laptop.product_id}`
    );
  };

  return (
    <div className="hero-container">
      <div className="hero-overlay" />

      <div className="hero-content">
        {/* LEFT */}
        <div className="hero-text">
          <h1>
            Laptop Hiệu Năng Cao <br />
            <span>Thông Minh & Hiện Đại</span>
          </h1>

          <p className="hero-quote">
            "{quotes[quoteIndex]}"
          </p>

          <div className="hero-details">
            {/* TITLE */}
            <h3>{laptop.title}</h3>

            {/* DESCRIPTION */}
            <p>{laptop.description}</p>

            {/* SPECS */}
            <p>
              {laptop.hl_cpu || "Hiệu năng mạnh mẽ"}{" "}
              | {laptop.hl_ram || "RAM tốc độ cao"}
            </p>

            {/* PRICE */}
            <h2>
              {price.toLocaleString("vi-VN")}₫
            </h2>
          </div>

          <div className="hero-buttons">
            <button
              className="btn-primary"
              onClick={handleBuyNow}
            >
              Mua Ngay
            </button>

            <button
              className="btn-secondary"
              onClick={handleDetails}
            >
              Xem Chi Tiết
            </button>
          </div>
        </div>

        {/* RIGHT */}
        <div className="hero-image">
          <img
            src={image}
            alt={laptop.title}
            onError={(e) => {
              e.target.src = laptopImg;
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;