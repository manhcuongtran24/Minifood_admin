import { useEffect, useState, useRef } from "react";

export default function FoodForm({
  addFood,
  editingFood,
  updateFood,
  onAddressSelect,
}) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [address, setAddress] = useState("");
  
  const [suggestions, setSuggestions] = useState([]);
  const [coordinates, setCoordinates] = useState({ lat: null, lng: null });

  // Dùng useRef để giữ ID của bộ đếm thời gian debounce, tránh bị reset khi component re-render
  const debounceTimeoutRef = useRef(null);

  // Đổ dữ liệu cũ vào form khi ấn nút "Sửa"
  useEffect(() => {
    if (editingFood) {
      setName(editingFood.name);
      setCategory(editingFood.category);
      setAddress(editingFood.address);
      setCoordinates({
        lat: editingFood.lat || null,
        lng: editingFood.lng || null,
      });
    }
  }, [editingFood]);

  // HÀM XỬ LÝ KHI GÕ CHỮ (Debounce xử lý trực tiếp tại đây)
  const handleAddressChange = (value) => {
    setAddress(value); // Cập nhật chữ hiển thị trong ô input ngay lập tức

    // Hủy bộ đếm chờ của ký tự gõ trước đó nếu người dùng vẫn đang gõ liên tục
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }

    // Nếu chuỗi quá ngắn thì không tìm kiếm
    if (value.trim().length <= 2) {
      setSuggestions([]);
      return;
    }

    // Thiết lập hàng đợi: Dừng gõ đúng 400ms thì mới thực hiện tìm kiếm
    debounceTimeoutRef.current = setTimeout(async () => {
      try {
        console.log("--- Đang kết nối API tìm kiếm từ khóa:", value);
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(value)}&countrycodes=vn&limit=5`
        );
        
        if (response.ok) {
          const data = await response.json();
          if (data && data.length > 0) {
            setSuggestions(data);
            return; // Đã có dữ liệu thật từ API, kết thúc hàm tại đây
          }
        }
        
        // CƠ CHẾ DỰ PHÒNG: Nếu API sập hoặc IP của bạn bị chặn, tự kích hoạt dữ liệu giả để kiểm tra CSS hiển thị
        triggerMockData(value);

      } catch (error) {
        console.warn("API lỗi kết nối, chuyển sang nạp dữ liệu giả lập để test giao diện.");
        triggerMockData(value);
      }
    }, 400);
  };

  // Hàm tự sinh dữ liệu mẫu quanh Hà Nội để test lỗi giao diện
  const triggerMockData = (keyword) => {
    setSuggestions([
      { display_name: `[Mẫu] ${keyword} - Quận Cầu Giấy, Hà Nội`, lat: "21.0362", lon: "105.7901" },
      { display_name: `[Mẫu] ${keyword} - Quận Đống Đa, Hà Nội`, lat: "21.0123", lon: "105.8214" },
      { display_name: `[Mẫu] ${keyword} - Quận Hoàn Kiếm, Hà Nội`, lat: "21.0285", lon: "105.8542" }
    ]);
  };

  // HÀM XỬ LÝ KHI CLICK CHỌN ĐỊA CHỈ TRONG MENU ĐỔ XUỐNG
  const handleSelectSuggestion = (item) => {
    setAddress(item.display_name); // Điền chữ đầy đủ vào ô nhập
    setSuggestions([]); // Xóa danh sách gợi ý ngay để đóng menu (Không sợ bị lặp loop API)
    
    const coords = {
      lat: parseFloat(item.lat),
      lng: parseFloat(item.lon),
    };
    setCoordinates(coords);

    // Gửi tọa độ sang Bản đồ vẽ đường
    if (onAddressSelect) {
      onAddressSelect(coords);
    }
  };

  const handleSubmit = () => {
    const foodData = {
      name,
      category,
      address,
      lat: coordinates.lat,
      lng: coordinates.lng,
    };

    if (editingFood) {
      updateFood({ ...foodData, id: editingFood.id });
    } else {
      addFood(foodData);
    }

    setName("");
    setCategory("");
    setAddress("");
    setSuggestions([]);
    setCoordinates({ lat: null, lng: null });
  };

  return (
    <div className="food-form">
      <h2>{editingFood ? "Sửa quán ăn" : "Thêm quán ăn"}</h2>

      <input
        type="text"
        placeholder="Tên quán"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Loại món"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      {/* Ô nhập địa chỉ */}
      <div style={{ position: "relative", width: "100%" }}>
        <input
          type="text"
          placeholder="Nhập địa chỉ quán ăn..."
          value={address}
          onChange={(e) => handleAddressChange(e.target.value)} // Dùng hàm kiểm soát trực tiếp
          style={{ width: "100%", boxSizing: "border-box" }}
        />
        
        {/* Khối hiển thị Dropdown menu gợi ý */}
        {suggestions.length > 0 && (
          <ul
            style={{
              position: "absolute",
              top: "100%",
              left: 0,
              right: 0,
              backgroundColor: "#ffffff",
              border: "1px solid #dddddd",
              borderRadius: "4px",
              maxHeight: "180px",
              overflowY: "auto",
              zIndex: 999999, // Đẩy chỉ số lớp lên tối đa
              listStyle: "none",
              padding: 0,
              margin: "4px 0 0 0",
              boxShadow: "0 6px 16px rgba(0,0,0,0.15)",
              textAlign: "left",
            }}
          >
            {suggestions.map((item, index) => (
              <li
                key={index}
                onClick={() => handleSelectSuggestion(item)}
                style={{
                  padding: "10px 12px",
                  cursor: "pointer",
                  fontSize: "13px",
                  color: "#222222",
                  borderBottom: "1px solid #f5f5f5",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  backgroundColor: "#ffffff"
                }}
                onMouseEnter={(e) => (e.target.style.backgroundColor = "#f0f7ff")}
                onMouseLeave={(e) => (e.target.style.backgroundColor = "#ffffff")}
              >
                {item.display_name}
              </li>
            ))}
          </ul>
        )}
      </div>

      <button onClick={handleSubmit} style={{ marginTop: "15px" }}>
        {editingFood ? "Cập nhật" : "Thêm quán"}
      </button>
    </div>
  );
}