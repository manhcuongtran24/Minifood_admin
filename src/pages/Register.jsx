import { useState } from "react";

export default function Register({
  setIsLogin,
}) {

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleRegister = () => {

    if (!username || !password) {

      alert("Vui lòng nhập đầy đủ");

      return;
    }

    // Lấy danh sách user

    const users =
      JSON.parse(localStorage.getItem("users"))
      || [];

    // Kiểm tra user tồn tại

    const userExists = users.find(
      (u) =>
        u.username === username
    );

    if (userExists) {

      alert("Tài khoản đã tồn tại");

      return;
    }

    // Thêm user

    users.push({
      username,
      password,
    });

    // Lưu localStorage

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

    alert("Đăng ký thành công");

    // Chuyển sang login

    setIsLogin(true);
  };

  return (
    <div className="login-page">

      <div className="login-box">

        <h1>Đăng ký</h1>

        <input
          type="text"
          placeholder="Tên tài khoản"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Mật khẩu"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button onClick={handleRegister}>
          Đăng ký
        </button>

        <p className="switch-auth">

          Đã có tài khoản?

          <span
            onClick={() =>
              setIsLogin(true)
            }
          >
            Đăng nhập
          </span>

        </p>

      </div>

    </div>
  );
}