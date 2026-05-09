import React from "react";
import { logout } from "../utils/auth";

const LogoutButton = () => {
  return <button onClick={logout}>Çıkış Yap</button>;
};

export default LogoutButton;
