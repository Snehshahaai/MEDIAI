export function isAdminOrFaculty(role?: string | null): boolean {
  return role === "ADMIN" || role === "FACULTY";
}
