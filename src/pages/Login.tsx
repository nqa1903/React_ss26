import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const user = {
    email : "admin@gmail.com",
    password : "123456",
    role : "admin",
  }

  const [form , setForm] = useState({
    email : "",
    password : "",
    role : "",
  })

  const handleLogin = (e:React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  }

  const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {

  }

  return (
    <div>
      <h1>Trang Login</h1>
      <form action="" onSubmit={handleLogin}>
        <input type="text" placeholder="nhap email" value={form.email} onChange={handleChange}/> <br />
        <input type="text" placeholder="nhap password" value={form.password} onChange={handleChange}/> <br />
        <select name="role">
          <option value="user">Nguoi dung</option>
          <option value="admin">Admin</option>
        </select>
        <button type="submit">Đăng nhập</button>
      </form>
    </div>
  );
}
