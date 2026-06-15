export const Roles = {
  ADMIN: "admin",
  VENDOR: "vendor",
  MEMBER: "member",
  AFFILIATE: "affiliate",
};

export function hasRole(
  userRole: string,
  allowedRoles: string[]
) {
  return allowedRoles.includes(
    userRole
  );
}

export function isAdmin(
  role?: string
) {
  return role === Roles.ADMIN;
}

export function isVendor(
  role?: string
) {
  return role === Roles.VENDOR;
}

export function isMember(
  role?: string
) {
  return role === Roles.MEMBER;
}

export function isAffiliate(
  role?: string
) {
  return role === Roles.AFFILIATE;
}