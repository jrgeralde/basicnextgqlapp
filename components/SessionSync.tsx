"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client"; // Better Auth instance
import { LogOut, RefreshCw, ShieldAlert } from "lucide-react";

export default function SessionSync() {
  const router = useRouter();
  const initialUserId = useRef<string | null>(null);
  const [isSessionMismatch, setIsSessionMismatch] = useState(false);
  const [newUserName, setNewUserName] = useState<string>("");

  const [currentUser, setCurrentUser] = useState<{ id: string; name: string } | null>(null);

  // Poll the session every 5 seconds to detect changes
  useEffect(() => {
    const fetchSession = async () => {
      try {
        const { data: session } = await authClient.getSession(); // returns { user: { id, name, ... } } or null
        setCurrentUser(session?.user || null);
      } catch {
        setCurrentUser(null);
      }
    };

    fetchSession();
    const interval = setInterval(fetchSession, 5000);

    return () => clearInterval(interval);
  }, []);

  // Compare with initial session to detect mismatch
  useEffect(() => {
    if (!currentUser) return;

    if (initialUserId.current === null) {
      initialUserId.current = currentUser.id;
    } else if (currentUser.id !== initialUserId.current) {
      if (!isSessionMismatch) {
        setNewUserName(currentUser.name || "another user");
        setIsSessionMismatch(true);
      }
    }
  }, [currentUser, isSessionMismatch]);

  if (!isSessionMismatch) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-lg shadow-2xl max-w-md w-full p-6 text-center border-2 border-red-100">
        <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
          <ShieldAlert className="w-8 h-8 text-red-600" />
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-2">Session Changed</h2>

        <p className="text-gray-600 mb-6">
          You have logged in as{" "}
          <span className="font-semibold text-gray-900">{newUserName}</span> in another tab.
          <br />
          <br />
          To prevent accidental changes to the wrong account, this tab has been paused.
        </p>

        <div className="flex flex-col gap-3">
          <button
            onClick={() => window.location.reload()}
            className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
          >
            <RefreshCw size={18} />
            Switch to {newUserName}
          </button>

          <button
            onClick={async () => {
              await authClient.signOut(); // cookie-based sign out
              router.push("/");
            }}
            className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg font-medium transition-colors"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
