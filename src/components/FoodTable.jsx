export default function FoodTable({
  foods,
  deleteFood,
  setEditingFood,
}) {

  return (
    <div className="food-table">

      <h2>Danh sách quán ăn</h2>

      <table>

        <thead>

          <tr>
            <th>Tên quán</th>

            <th>Loại món</th>

            <th>Địa chỉ</th>

            <th>Đánh giá</th>

            <th>Lượt đánh giá</th>

            <th>Hành động</th>
          </tr>

        </thead>

        <tbody>

          {foods.map((food) => (

            <tr key={food.id}>

              <td>{food.name}</td>

              <td>{food.category}</td>

              <td>{food.address}</td>

              <td>
                ⭐ {food.rating}
              </td>

              <td>
                {food.reviews} lượt
              </td>

              <td>

                <button
                  className="edit-btn"
                  onClick={() =>
                    setEditingFood(food)
                  }
                >
                  Sửa
                </button>

                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteFood(food.id)
                  }
                >
                  Xóa
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}