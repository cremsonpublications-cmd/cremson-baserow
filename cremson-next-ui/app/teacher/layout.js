"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "../../context/AppContext";

export default function TeacherLayout({ children }) {
  const router = useRouter();
  const { user, authToken, authLoading } = useApp();

  const role = user?.role?.toLowerCase();
  const isTeacher = user && (role === "teacher" || role === "admin" || role === "superadmin" || user?.is_admin);

  useEffect(() => {
    if (authLoading) return;
    if (!authToken) {
      router.replace("/auth/signin");
      return;
    }
    if (user && !isTeacher) {
      router.replace("/");
    }
  }, [authLoading, authToken, user, isTeacher, router]);

  // Show spinner while resolving auth
  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-red-700 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!authToken || !isTeacher) return null;

  return <>{children}</>;
}
