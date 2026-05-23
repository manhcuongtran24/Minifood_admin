export default function Sidebar({
  setActivePage,
  handleLogout,
}) {

  return (

    <div className="sidebar">

      <h2>
        Food Admin
      </h2>

      <ul>

        <li
          onClick={() =>
            setActivePage(
              "dashboard"
            )
          }
        >
          Trang chủ
        </li>

        <li
          onClick={() =>
            setActivePage(
              "foods"
            )
          }
        >
          Quản lý quán ăn
        </li>

      </ul>

      <button
        className="logout-btn"
        onClick={handleLogout}
      >
        Đăng xuất
      </button>

    </div>
  );
}