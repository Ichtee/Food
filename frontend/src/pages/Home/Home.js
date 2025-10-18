import { useEffect, useState } from "react";

export const HomePage = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div>
      <h2>Danh sách người dùng</h2>
      <ul>
        {users.map((u) => (
          <li key={u.id}>{u.name} - {u.age} tuổi</li>
        ))}
      </ul>
    </div>
  );
}