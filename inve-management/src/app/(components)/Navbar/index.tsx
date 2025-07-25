
"use client";

import {
  setIsSidebarCollapsed,
  setIsDarkMode,
  setIsCartOpen,
} from "@/state/globalSlice";
import { useAppDispatch, useAppSelector } from "@/app/redux";

import { Bell, Menu, Moon, Settings, Sun, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import CartDrawer from "../CartDrawer"; // ✅ new component

const Navbar = () => {
  const dispatch = useAppDispatch();
  const isSidebarCollapsed = useAppSelector((state) => state.global.isSidebarCollapsed);
  const isDarkMode = useAppSelector((state) => state.global.isDarkMode);
  const isCartOpen = useAppSelector((state) => state.global.isCartOpen);

  const [userName, setUserName] = useState<string | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser && storedUser !== "undefined") {
      setUserName(JSON.parse(storedUser).name);
    }
  }, []);

  return (
    <div className="relative flex justify-between items-center w-full mb-7">
      {/* LEFT: Sidebar + Search */}
      <div className="flex items-center gap-5">
        <button onClick={() => dispatch(setIsSidebarCollapsed(!isSidebarCollapsed))}
          className="px-3 py-3 bg-gray-100 rounded-full hover:bg-blue-100"
        >
          <Menu className="w-4 h-4" />
        </button>
        <div className="relative">
          <input
            type="search"
            placeholder="Start type to search groups & products"
            className="pl-10 pr-4 py-2 w-60 border-2 border-gray-300 bg-white rounded-lg"
          />
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center">
            <Bell className="text-gray-500" size={20} />
          </div>
        </div>
      </div>

      {/* RIGHT: Icons */}
      <div className="flex items-center gap-5">
        <button onClick={() => dispatch(setIsDarkMode(!isDarkMode))}>
          {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
        </button>

        <div className="relative">
          <ShoppingCart
            size={24}
            className="cursor-pointer text-gray-600"
            onClick={() => dispatch(setIsCartOpen(true))}
          />
        </div>

        <div className="hidden md:flex items-center gap-3">
          <span className="font-semibold">{userName || "Guest"}</span>
        </div>

        <Link href="/settings">
          <Settings className="text-gray-600" size={24} />
        </Link>
      </div>

      {isCartOpen && <CartDrawer />} {/* ✅ Drawer added */}
    </div>
  );
};

export default Navbar;
