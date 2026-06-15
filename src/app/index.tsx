import { Redirect, type Href } from "expo-router";

import { useAuthStore } from "@/store/authStore";

function getHomeHref(role: "hrd" | "karyawan" | null): Href {
  return role === "hrd"
    ? ("/(hrd)/dashboard" as Href)
    : ("/(karyawan)/beranda" as Href);
}

export default function Index() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isHydrated = useAuthStore((state) => state.isHydrated);
  const role = useAuthStore((state) => state.role);

  if (!isHydrated) {
    return null;
  }

  return <Redirect href={isAuthenticated ? getHomeHref(role) : "/login"} />;
}
