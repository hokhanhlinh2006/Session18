import { useMemo } from "react";

function UserList() {
  // Mảng người dùng gốc
  const users = [
    { id: 1, name: "Linh", age: 17 },
    { id: 2, name: "Hoa", age: 20 },
    { id: 3, name: "Nam", age: 25 },
    { id: 4, name: "Minh", age: 16 },
  ];

  // useMemo: chỉ tính toán lại khi "users" thay đổi
  const filteredUsers = useMemo(() => {
    return users.filter((user) => user.age > 18);
  }, [users]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Danh sách người dùng trên 18 tuổi</h2>
      <ul>
        {filteredUsers.map((user) => (
          <li key={user.id}>
            {user.name} ({user.age} tuổi)
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
