import { useEffect, useState } from "react";
import API from "../../api/axios";
import "./LaptopPage.css";
import { useNavigate } from "react-router-dom";
import laptopImg from "../../components/assets/image.png";

// 🔥 MAP ID → TEXT
const categoryMap = {
  2: "Laptop Gaming",
  5: "Laptop Office",
};

const brandMap = {
  2: "Dell",
  3: "MSI",
  4: "ASUS",
  5: "Acer",
};

// 🔥 reverse map TEXT → ID
const brandReverseMap = Object.fromEntries(
  Object.entries(brandMap).map(([id, name]) => [name.toLowerCase(), id])
);

const categoryReverseMap = Object.fromEntries(
  Object.entries(categoryMap).map(([id, name]) => [name.toLowerCase(), id])
);

const LaptopPage = () => {
  const [laptops, setLaptops] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    category_id: "",
    brand_id: "",
    min_price: "",
    max_price: "",
  });

  const [search, setSearch] = useState("");

  const navigate = useNavigate();
  const baseURL = import.meta.env.VITE_BACKEND_URL || "http://localhost:8000/";

  const fetchLaptops = async () => {
    try {
      setLoading(true);

      const params = {
        skip: 0,
        limit: 20,
        is_active: true,
      };

      if (search.trim()) params.search = search;

      if (filters.brand_id) params.brand_id = filters.brand_id;
      if (filters.category_id) params.category_id = filters.category_id;
      if (filters.min_price) params.min_price = filters.min_price;
      if (filters.max_price) params.max_price = filters.max_price;

      const res = await API.get("/products", { params });

      setLaptops(res.data.products || []);
    } catch (err) {
      console.error("Lỗi lấy sản phẩm:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLaptops();
  }, [filters, search]);

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="laptops-page">
      <h1>Danh sách Laptop</h1>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Tìm kiếm..."
        className="search-bar"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* FILTER (FIXED) */}
      <div className="filters">

        {/* BRAND */}
        <select name="brand_id" onChange={handleChange}>
          <option value="">Tất cả thương hiệu</option>
          {Object.entries(brandMap).map(([id, name]) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>

        {/* CATEGORY */}
        <select name="category_id" onChange={handleChange}>
          <option value="">Tất cả danh mục</option>
          {Object.entries(categoryMap).map(([id, name]) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>

        <input
          name="min_price"
          type="number"
          placeholder="Giá thấp nhất"
          onChange={handleChange}
        />

        <input
          name="max_price"
          type="number"
          placeholder="Giá cao nhất"
          onChange={handleChange}
        />
      </div>

      {/* GRID */}
      <div className="laptop-grid">
        {loading ? (
          <p>Đang tải...</p>
        ) : laptops.length > 0 ? (
          laptops.map((lap) => (
            <div
              key={lap.product_id}
              className="laptop-card"
              onClick={() => navigate(`/products/${lap.product_id}`)}
            >
              <img
                src={
                  lap.images?.length > 0
                    ? `${baseURL}${lap.images[0]}`
                    : laptopImg
                }
                alt={lap.title}
              />

              <div className="card-body">
                <h3>
                  {brandMap[lap.brand_id]} {lap.title}
                </h3>

                <p>{lap.description}</p>

                <div className="bottom">
                  <span className="price">
                    {lap.variants?.[0]?.price?.toLocaleString("vi-VN")} ₫
                  </span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>Không có sản phẩm</p>
        )}
      </div>
    </div>
  );
};

export default LaptopPage;