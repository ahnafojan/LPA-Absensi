export type AuthRole = "karyawan" | "hrd";

export interface AuthUser {
  name: string;
  username: string;
  password: string;
  nik: string;
  divisi: string;
  jabatan: string;
  photoUri?: string;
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
        name: "Andi Saputra",
        username: "karyawan",
        password: "123",
        nik: "202301087",
        divisi: "Produksi - Line 4",
        jabatan: "Operator",
      },
    };
  }

  if (username === "hrd" && password === "123") {
    return {
      token: "mock-token",
      role: "hrd",
      user: {
        name: "Budi Santoso",
        username: "hrd",
        password: "123",
        nik: "202301088",
        divisi: "HR & Admin",
        jabatan: "HRD Staff",
      },
    };
  }

  throw new Error("Username atau kata sandi salah");
}
