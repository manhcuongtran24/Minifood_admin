import { useState, useEffect } from "react";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

function App() {
  // 1. Quản lý trạng thái Đăng nhập (Được tối ưu đồng bộ)
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );
  const [isLogin, setIsLogin] = useState(true);

  // 2. Quản lý trạng thái Bản đồ & Chỉ đường (Tích hợp tính năng WebGIS nâng cao)
  const [userLocation, setUserLocation] = useState(null); // Tọa độ của bạn { lat, lng }
  const [destination, setDestination] = useState(null);   // Tọa độ quán ăn { lat, lng }
  const [travelMode, setTravelMode] = useState("foot");    // Phương tiện: "foot" (đi bộ) hoặc "bike" (xe máy)

  // Hàm kích hoạt định vị GPS của trình duyệt để lấy vị trí hiện tại của người dùng
  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setUserLocation(coords);
          console.log("📍 Đã xác định vị trí hiện tại của bạn:", coords);
        },
        (error) => {
          console.warn("Không thể lấy vị trí GPS trực tiếp (Có thể do chưa cấp quyền):", error.message);
        }
      );
    } else {
      alert("Trình duyệt của bạn không hỗ trợ định vị vị trí.");
    }
  };

  // Tự động quét tìm vị trí của người dùng ngay khi họ đăng nhập vào hệ thống thành công
  useEffect(() => {
    if (isLoggedIn) {
      getCurrentLocation();
    }
  }, [isLoggedIn]);

  // Hàm xử lý Đăng nhập thành công (Gộp việc set State và ghi nhớ vào localStorage làm một)
  const handleLoginSuccess = () => {
    localStorage.setItem("isLoggedIn", "true");
    setIsLoggedIn(true);
  };

  // Hàm xử lý Đăng xuất an toàn (Xóa sạch dấu vết đăng nhập và reset bản đồ)
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    setDestination(null); // Xóa tuyến đường cũ khi thoát
  };

  // ================= CHƯA LOGIN =================
  if (!isLoggedIn) {
    return isLogin ? (
      <Login
        setIsLoggedIn={handleLoginSuccess} // Sử dụng hàm bọc an toàn ở trên
        setIsLogin={setIsLogin}
      />
    ) : (
      <Register
        setIsLogin={setIsLogin}
      />
    );
  }

  // ================= ĐÃ LOGIN =================
  // Đẩy toàn bộ các State cầu nối định vị xuống Dashboard để điều phối sang Form và Map
  return (
    <Dashboard
      onLogout={handleLogout}
      userLocation={userLocation}
      getUserLocation={getCurrentLocation}
      destination={destination}
      setDestination={setDestination}
      travelMode={travelMode}
      setTravelMode={setTravelMode}
    />
  );
}

export default App;