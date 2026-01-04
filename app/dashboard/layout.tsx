"use client";

import React, { ReactNode } from "react";
import { LogOut } from "lucide-react";
import { authClient, useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { showMessage } from "@/components/MessageModal";
import { showConfirm } from "@/components/ConfirmModal";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const router = useRouter();
  const { data } = useSession();

  const handleLogout = async () => {
    const confirmed = await showConfirm("Are you sure you want to log out?", {
        okText: "Yes, Log Out",
        cancelText: "Cancel",
        okColor: "bg-red-600 hover:bg-red-700",
    });

    if (confirmed) {
        await authClient.signOut();
        router.push("/");
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-blue-500 text-white shadow-md px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold">Dashboard</h1>
        <nav>
          <ul className="flex space-x-4 items-center">
            <li>
              <a href="/dashboard" className="hover:text-blue-200">
                Home
              </a>
            </li>
            <li>
              <a href="/dashboard/profile" className="hover:text-blue-200">
                Profile
              </a>
            </li>
            <li>
              <button 
                onClick={handleLogout}
                className="hover:text-blue-200 flex items-center"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </li>
          </ul>
        </nav>
      </header>

      {/* Main content */}
      <main className="flex-1 overflow-auto p-6">{children}</main>

      {/* Bottom Footer */}
      <footer className="sticky bottom-0 z-50 bg-blue-500 text-white shadow-inner px-6 py-4 flex justify-between items-center text-sm">
        <span className="font-semibold">{data?.user?.name}</span>
        <span>&copy; {new Date().getFullYear()} My App. All rights reserved.</span>
      </footer>
    </div>
  );
}
