import React from "react";
import { isLoggedIn } from "../utils/auth";

const Dashboard = () => {
  if (!isLoggedIn()) {
    window.location.href = "/login";
    return null;
  }

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Giriş yaptığınız için bu sayfayı görebiliyorsunuz.</p>
    </div>
  );
};

export default Dashboard;
