import "../global.css";

import { useEffect } from "react";
import { Stack, useRouter, useSegments, type Href } from "expo-router";

import { useAuthStore } from "@/store/authStore";

function getHomeHref(role: "hrd" | "karyawan" | null): Href {
  return role === "hrd"
    ? ("/(hrd)/dashboard" as Href)
    : ("/(karyawan)/beranda" as Href);
}

export default function RootLayout() {
  const router = useRouter();
  const segments = useSegments();
  const firstSegment = segments[0];
  const hydrateAuth = useAuthStore((state) => state.hydrateAuth);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isHydrated = useAuthStore((state) => state.isHydrated);
  const role = useAuthStore((state) => state.role);

  useEffect(() => {
    void hydrateAuth();
  }, [hydrateAuth]);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    const isLoginRoute = firstSegment === "login";
    const isHrdRoute = firstSegment === "(hrd)";
    const isKaryawanRoute = firstSegment === "(karyawan)";

    if (!isAuthenticated) {
      if (!isLoginRoute) {
        router.replace("/login");
      }

      return;
    }

    if (!role) {
      return;
    }

    if (!firstSegment || isLoginRoute) {
      router.replace(getHomeHref(role));
      return;
    }

    if (role === "hrd" && isKaryawanRoute) {
      router.replace("/(hrd)/dashboard");
      return;
    }

    if (role === "karyawan" && isHrdRoute) {
      router.replace("/(karyawan)/beranda");
    }
  }, [firstSegment, isAuthenticated, isHydrated, role, router]);

  return <Stack screenOptions={{ headerShown: false }} />;
}
