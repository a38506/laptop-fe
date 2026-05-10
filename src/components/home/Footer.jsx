import React from "react";
import {
  FaGithub,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* ===== THƯƠNG HIỆU ===== */}
        <div className="footer-section">
          <h2>Lapify</h2>

          <p>
            Chuyên cung cấp laptop hiệu năng cao
            với mức giá hợp lý dành cho sinh viên,
            lập trình viên và dân văn phòng.
          </p>
        </div>

        {/* ===== LIÊN HỆ ===== */}
        <div className="footer-section">
          <h4>Liên Hệ</h4>

          <p>
            <FaEnvelope /> support@lapify.com
          </p>

          <p>
            <FaMapMarkerAlt /> Hà Nội, Việt Nam
          </p>
        </div>

        {/* ===== MẠNG XÃ HỘI ===== */}
        <div className="footer-section">
          <h4>Kết Nối</h4>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub /> GitHub
          </a>
        </div>
      </div>

      {/* ===== BOTTOM ===== */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Lapify.
          Tất cả quyền được bảo lưu.
        </p>
      </div>
    </footer>
  );
};

export default Footer;