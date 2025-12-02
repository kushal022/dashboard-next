"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Package, ShoppingCart, Users, Settings } from "lucide-react";
import { X } from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: <Home size={18} />, path: "/dashboard" },
  {
    name: "Products",
    icon: <Package size={18} />,
    path: "/dashboard/products",
  },
  {
    name: "Orders",
    icon: <ShoppingCart size={18} />,
    path: "/dashboard/orders",
  },
  { name: "Users", icon: <Users size={18} />, path: "/dashboard/users" },
  {
    name: "Settings",
    icon: <Settings size={18} />,
    path: "/dashboard/settings",
  },
];

export default function Sidebar({ open, onClose }) {
  const pathname = usePathname();

  return (
    <>
      {/* BACKDROP */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 md:hidden  z-30"
          onClick={onClose}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`flex flex-col
          fixed top-0 left-0 h-screen md:w-64 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200
          border-r border-gray-300 dark:border-gray-800 z-40 transform transition-transform duration-300 
            ${open ? "translate-x-0 right-0" : "-translate-x-64 "}
          `} 
      >
        <div className="flex justify-between items-center px-4 h-16 border-b border-gray-300 dark:border-gray-800 shadow-md">
          <h2 className="font-bold text-2xl p-6 ">Menu</h2>
          <button className="md:hidden" onClick={onClose}>
            <X />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => (
            <Link key={item.path} href={item.path}>
              <div
                className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition 
                ${
                  pathname === item.path
                    ? "bg-gray-300 dark:bg-gray-700"
                    : "hover:bg-gray-200 dark:hover:bg-gray-800"
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </div>
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
}
