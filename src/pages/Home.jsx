import { useEffect, useState } from "react";
import HeroBanner from "../components/home/HeroBanner";
import LaptopCard from "../components/home/LaptopCard";
import API from "../api/axios";
import "./Home.css";
import Footer from "../components/home/Footer";

const Home = () => {
  const [laptops, setLaptops] = useState([]);

  useEffect(() => {
    const fetchLaptops = async () => {
      try {
        const res = await API.get("/products");

        // lấy danh sách sản phẩm
        setLaptops(res.data.products || []);
      } catch (error) {
        console.error(
          "Lỗi khi lấy danh sách laptop:",
          error
        );
      }
    };

    fetchLaptops();
  }, []);

  // 🔥 Laptop văn phòng
  const officeLaptops = laptops.filter((lap) =>
    lap.description
      ?.toLowerCase()
      .includes("office")
  );

  // 🔥 Laptop gaming
  const gamingLaptops = laptops.filter((lap) =>
    lap.description
      ?.toLowerCase()
      .includes("gaming")
  );

  return (
    <div className="home-container">
      {/* Banner */}
      <HeroBanner />

      {/* Laptop văn phòng */}
      <div className="category-section">
        <h2>Laptop Văn Phòng</h2>

        <LaptopCard laptops={officeLaptops} />
      </div>

      {/* Laptop gaming */}
      <div className="category-section">
        <h2>Laptop Gaming</h2>

        <LaptopCard laptops={gamingLaptops} />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;