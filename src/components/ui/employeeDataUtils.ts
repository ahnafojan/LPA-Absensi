import { getFirstImageUri } from "./userAvatarUtils";

type ReferenceLike =
  | {
      name?: string | null;
    }
  | string
  | null
  | undefined;

type EmployeeUserLike = {
  divisi?: ReferenceLike;
  jabatan?: ReferenceLike;
  namaLengkap?: string | null;
  name?: string | null;
  nik?: string | null;
  photoUri?: string | null;
  photoUrl?: string | null;
  username?: string | null;
} | null;

type EmployeeDataLike = {
  divisi?: ReferenceLike;
  jabatan?: ReferenceLike;
  namaLengkap?: string | null;
  name?: string | null;
  nik?: string | null;
  photoUri?: string | null;
  photoUrl?: string | null;
  user?: EmployeeUserLike;
  username?: string | null;
} | null;

function getTrimmedText(value?: string | null) {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function getFirstText(...values: Array<string | null | undefined>) {
  for (const value of values) {
    const text = getTrimmedText(value);

    if (text) {
      return text;
    }
  }

  return undefined;
}

function getReferenceName(value?: ReferenceLike) {
  if (typeof value === "string") {
    return getTrimmedText(value);
  }

  return getTrimmedText(value?.name);
}

export function getEmployeeDisplayName(
  employee?: EmployeeDataLike,
  fallback = "Tanpa Nama",
) {
  return (
    getFirstText(
      employee?.namaLengkap,
      employee?.name,
      employee?.user?.namaLengkap,
      employee?.user?.name,
      employee?.username,
      employee?.user?.username,
    ) ?? fallback
  );
}

export function getEmployeeDivisionLabel(
  employee?: EmployeeDataLike,
  fallback = "-",
) {
  return (
    getReferenceName(employee?.divisi) ??
    getReferenceName(employee?.user?.divisi) ??
    fallback
  );
}

export function getEmployeeJobTitleLabel(
  employee?: EmployeeDataLike,
  fallback = "-",
) {
  return (
    getReferenceName(employee?.jabatan) ??
    getReferenceName(employee?.user?.jabatan) ??
    fallback
  );
}

export function getEmployeeNikLabel(
  employee?: EmployeeDataLike,
  fallback = "-",
) {
  return getFirstText(employee?.nik, employee?.user?.nik) ?? fallback;
}

export function getEmployeePhotoUri(employee?: EmployeeDataLike) {
  return getFirstImageUri(
    employee?.photoUri,
    employee?.photoUrl,
    employee?.user?.photoUri,
    employee?.user?.photoUrl,
  );
}

export function getEmployeeUsernameLabel(
  employee?: EmployeeDataLike,
  fallback = "-",
) {
  return getFirstText(
    employee?.username,
    employee?.user?.username,
  ) ?? fallback;
}
