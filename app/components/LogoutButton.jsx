"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { LogoutUser } from "../helpers/authFunctions";

const LogoutButton = () => {
  const router = useRouter();

  const handleLogout = () => {
    LogoutUser();
    router.replace("/");
  };

  return (
    <button
      onClick={handleLogout}
      className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm transition text-white border border-zinc-700 cursor-pointer"
    >
      Logout
    </button>
  );
};

export default LogoutButton;
