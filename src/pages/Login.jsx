import { useState } from "react";

export default function Login({
  setIsLoggedIn,
  setIsLogin,
}) {

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleLogin = () => {

    // Lấy user

    const users =
      JSON.parse(
        localStorage.getItem("users")
      ) || [];

    // Kiểm tra tài khoản

    const user = users.find(
      (u) =>
        u.username === username &&
        u.password === password
    );

    if (user) {

      // Lưu login

      localStorage.setItem(
        "isLoggedIn",
        "true"
      );

      // Cập nhật React

      setIsLoggedIn(true);

    } else {

      alert(
        "Sai tài khoản hoặc mật khẩu"
      );

    }
  };

  return (

    <div className="login-page">

      <div className="login-box">

        <h1>Đăng nhập</h1>

        <input
          type="text"
          placeholder="Tên tài khoản"
          value={username}
          onChange={(e) =>
            setUsername(
              e.target.value
            )
          }
        />

        <input
          type="password"
          placeholder="Mật khẩu"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
        />

        <button onClick={handleLogin}>
          Đăng nhập
        </button>

        <p className="switch-auth">

          Chưa có tài khoản?

          <span
            onClick={() =>
              setIsLogin(false)
            }
          >
            Đăng ký
          </span>

        </p>

      </div>

    </div>
  );
}