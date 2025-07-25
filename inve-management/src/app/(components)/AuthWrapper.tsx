"use client";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";

const AuthWrapper = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token && pathname !== "/login" && pathname !== "/signup") {
      router.replace("/login");
    }
  }, [pathname]);

  return <>{children}</>;
};

export default AuthWrapper;
