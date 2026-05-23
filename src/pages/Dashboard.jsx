import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import MapView from "../components/MapView";
import FoodForm from "../components/FoodForm";
import FoodTable from "../components/FoodTable";

export default function Dashboard({
  onLogout,          // Nhận hàm logout tập trung từ App.jsx
  userLocation,      // Tọa độ GPS của người dùng
  getUserLocation,   // Hàm kích hoạt định vị lại
  destination,       // Tọa độ quán ăn mục tiêu
  setDestination,    // Hàm thay đổi quán ăn mục tiêu
  travelMode,        // Phương tiện hiện tại ("foot" hoặc "bike")
  setTravelMode,     // Hàm đổi phương tiện
}) {
  const navigate = useNavigate();

  // ===== DANH SÁCH QUÁN ĂN =====
  const [foods, setFoods] = useState([
    {
      id: 1,
      name: "Bún chả Hà Nội",
      category: "Bún",
      address: "Cầu Giấy",
      lat: 21.0362, // Thêm tọa độ mẫu để bản đồ hiển thị dữ liệu gốc
      lng: 105.7901,
      rating: 4.8,
      reviews: 120,
    },
    {
      id: 2,
      name: "Phở bò",
      category: "Phở",
      address: "Ba Đình",
      lat: 21.0341,
      lng: 105.8312,
      rating: 4.5,
      reviews: 95,
    },
    {
      id: 3,
      name: "Cơm tấm",
      category: "Cơm",
      address: "Đống Đa",
      lat: 21.0123,
      lng: 105.8214,
      rating: 4.7,
      reviews: 200,
    },
  ]);

  // ===== CHUYỂN TRANG =====
  const [activePage, setActivePage] = useState("dashboard");

  // ===== QUÁN ĂN ĐANG SỬA =====
  const [editingFood, setEditingFood] = useState(null);

  // ===== THÊM QUÁN ĂN =====
  const addFood = (food) => {
    const newFood = {
      id: Date.now(),
      ...food,
    };
    setFoods([...foods, newFood]);
  };

  // ===== XÓA QUÁN ĂN =====
  const deleteFood = (id) => {
    const updatedFoods = foods.filter((food) => food.id !== id);
    setFoods(updatedFoods);
    
    // Nếu lỡ xóa trúng quán đang dẫn đường thì xóa đường đi trên bản đồ luôn
    setDestination(null);
  };

  // ===== CẬP NHẬT QUÁN ĂN =====
  const updateFood = (updatedFood) => {
    const updatedFoods = foods.map((food) =>
      food.id === updatedFood.id ? updatedFood : food
    );
    setFoods(updatedFoods);
    setEditingFood(null);
  };

  // ===== XỬ LÝ ĐĂNG XUẤT TRƠN TRU =====
  const handleLogoutClick = () => {
    onLogout();       // Xóa trạng thái login ở App.jsx và localStorage
    navigate("/");    // Chuyển hướng về trang login
  };

  // ===== HÀM BỔ SUNG: CLICK VÀO QUÁN ĂN ĐỂ CHỈ ĐƯỜNG NGAY =====
  const handleSelectRoute = (foodItem) => {
    if (foodItem.lat && foodItem.lng) {
      setDestination({ lat: foodItem.lat, lng: foodItem.lng });
      setActivePage("dashboard"); // Tự động chuyển về tab Bản đồ để xem đường đi
    } else {
      alert("Quán ăn này chưa có dữ liệu tọa độ thực tế trên bản đồ!");
    }
  };

  return (
    <div className="app">
      {/* ===== SIDEBAR ===== */}
      <Sidebar setActivePage={setActivePage} handleLogout={handleLogoutClick} />

      {/* ===== CONTENT ===== */}
      <div className="content">
        <h1 className="title">Mini Food Map</h1>

        {/* ===== TRANG CHỦ: BẢN ĐỒ & THỐNG KÊ ===== */}
        {activePage === "dashboard" && (
          <>
            {/* HERO */}
            <div className="hero-section">
              <div className="hero-text">
                <h1>Chào mừng đến với Food Admin</h1>
                <p>Hệ thống quản lý quán ăn và bản đồ WebGIS chỉ đường thông minh</p>
              </div>
            </div>

            {/* STATS TRỰC QUAN */}
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Tổng quán ăn</h3>
                <p>{foods.length}</p>
              </div>
              <div className="stat-card">
                <h3>Người dùng</h3>
                <p>1,250</p>
              </div>
              <div className="stat-card">
                <h3>Lượt đánh giá</h3>
                <p>5,430</p>
              </div>
              <div className="stat-card">
                <h3>Lượt truy cập</h3>
                <p>12,800</p>
              </div>
            </div>

            {/* THANH ĐIỀU KHIỂN CHỈ ĐƯỜNG NHANH TRÊN BẢN ĐỒ */}
            <div className="map-control-bar" style={{
              display: "flex", gap: "15px", alignItems: "center",
              margin: "20px 0 10px 0", padding: "10px 15px",
              backgroundColor: "#f8f9fa", borderRadius: "8px", border: "1px solid #e9ecef"
            }}>
              <button 
                className = "btn-locaction"
                onClick={getUserLocation}
                style={{
                  padding: "8px 12px", backgroundColor: "#28a745", color: "#fff",
                  border: "none", borderRadius: "4px", cursor: "pointer", fontWeight: "500"
                }}
              >
                📍 Vị trí
              </button>

              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <label style={{ fontWeight: "600", fontSize: "14px", color: "#495057" }}>Chế độ đi:</label>
                <select 
                  value={travelMode} 
                  onChange={(e) => setTravelMode(e.target.value)}
                  style={{ padding: "6px 12px", borderRadius: "4px", border: "1px solid #ced4da" }}
                >
                  <option value="foot">🚶 Đi bộ (Walking)</option>
                  <option value="bike">🏍️ Đi xe máy (Driving)</option>
                </select>
              </div>

              {destination && (
                <button 
                  onClick={() => setDestination(null)}
                  style={{
                    padding: "6px 12px", backgroundColor: "#dc3545", color: "#fff",
                    border: "none", borderRadius: "4px", cursor: "pointer", marginLeft: "auto"
                  }}
                >
                  ❌ Xóa tuyến đường
                </button>
              )}
            </div>

            {/* BẢN ĐỒ: Nhận đầy đủ dữ liệu định vị để tự vẽ Polyline đường đi */}
            <MapView 
              userLocation={userLocation} 
              destination={destination} 
              travelMode={travelMode} 
            />
          </>
        )}

        {/* ===== TRANG QUẢN LÝ: DANH SÁCH & FORM NHẬP ===== */}
        {activePage === "foods" && (
          <>
            {/* FORM: Nhận hàm onAddressSelect để lấy tọa độ từ OpenStreetMap lưu lên App State */}
            <FoodForm
              addFood={addFood}
              editingFood={editingFood}
              updateFood={updateFood}
              onAddressSelect={(coords) => setDestination(coords)}
            />

            {/* BẢNG DỮ LIỆU: Thêm nút bấm Chỉ đường trực tiếp vào danh sách */}
            <FoodTable
              foods={foods}
              deleteFood={deleteFood}
              setEditingFood={setEditingFood}
              onSelectRoute={handleSelectRoute} // Truyền hàm xử lý xem đường đi xuống bảng dữ liệu
            />
          </>
        )}
      </div>
    </div>
  );
}