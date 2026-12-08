import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Backend la connect hotoy...");

  useEffect(() => {
    fetch("http://localhost:8081/")
      .then((res) => res.text())
      .then((data) => setMessage(data))
      .catch(() => setMessage("Backend connect zala nahi (8081 check kara)"));
  }, []);

  return (
    <div style={{ padding: "30px", fontFamily: "sans-serif" }}>
      <h2>React + Spring Boot Test</h2>
      <p>{message}</p>
    </div>
  );
}

export default App;