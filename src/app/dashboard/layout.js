"use client";

import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import { useState } from "react";

export default function DashboardLayout({ children }) {
     const [open, setOpen] = useState(true);
     const handleMenuClick = () => {
         setOpen(!open);
         console.log("Menu clicked", open);
     };
  return (
    <div className="flex bg-gray-950 text-gray-200">
      
      {/* Sidebar */}
      <Sidebar open={open} onClose={() => setOpen(false)} />

          {/* ${open ? "translate-x-0" : "-translate-x-64"} */}
      {/* Main content */}
      <div className={`flex-1 flex flex-col min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-all translate duration-300 ${open ? "md:ml-64" : "md:ml-0"}`}>
        
        {/* Navbar */}
        <Navbar open={open} onMenuClick={handleMenuClick} className="" />

        {/* Page conten  */}
        <div className="p-6">
          {children}
        </div>

      </div>
    </div>
  );
}
