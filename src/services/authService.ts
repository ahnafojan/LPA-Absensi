export type AuthRole = "karyawan" | "hrd";

export interface AuthUser {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  role: AuthRole;
  user: AuthUser;
}

export async function loginService(
  username: string,
  password: string,
): Promise<LoginResponse> {
  // TODO: ganti dengan axios.post('/api/auth/login') saat backend siap
  await new Promise<void>((resolve) => {
    setTimeout(resolve, 1000);
  });

  if (username === "karyawan" && password === "123") {
    return {
      token: "mock-token",
      role: "karyawan",
      user: {
        username: "karyawan",
        password: "123",
      },
    };
  }

  if (username === "hrd" && password === "123") {
    return {
      token: "mock-token",
      role: "hrd",
      user: {
        username: "hrd",
        password: "123",
      },
    };
  }

  throw new Error("Username atau kata sandi salah");
}
