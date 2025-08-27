import { useState, useCallback } from "react";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // useCallback: hàm không bị tạo lại mỗi lần render trừ khi dependencies thay đổi
  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      console.log({ email, password });
    },
    [email, password]
  );

  return (
    <form onSubmit={handleSubmit} style={{ padding: "20px", maxWidth: "300px" }}>
      <div>
        <label>Email</label>
        <br />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        />
      </div>
      <div>
        <label>Password</label>
        <br />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        />
      </div>
      <button type="submit">Submit</button>
    </form>
  );
}

export default LoginForm;
