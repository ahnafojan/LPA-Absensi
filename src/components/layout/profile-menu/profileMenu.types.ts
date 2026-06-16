import type { AuthUser } from "@/services/authService";

export type ProfileFormValues = Pick<
  AuthUser,
  "divisi" | "jabatan" | "name" | "nik" | "username"
> & {
  photoUri: string | null;
};

export type ProfileEditableField = keyof Omit<ProfileFormValues, "photoUri">;

export type ProfileFormErrors = Partial<Record<ProfileEditableField, string>>;

export type PasswordFormValues = {
  confirmPassword: string;
  currentPassword: string;
  newPassword: string;
};

export type PasswordFormField = keyof PasswordFormValues;

export type PasswordFormErrors = Partial<Record<PasswordFormField, string>>;
