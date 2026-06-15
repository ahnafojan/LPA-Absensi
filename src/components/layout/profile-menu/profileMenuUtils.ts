export function getInitials(name?: string, username?: string) {
  const source = name?.trim() || username?.trim() || "User";

  return source
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
