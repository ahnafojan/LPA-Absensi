export function getUserInitials(name: string) {
  return name
    .split(/[.\s_-]/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function getFirstImageUri(
  ...values: Array<string | null | undefined>
) {
  return (
    values.find(
      (value): value is string =>
        typeof value === "string" && value.trim().length > 0,
    ) ?? null
  );
}
