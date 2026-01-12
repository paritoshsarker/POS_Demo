export const hasPermission = (userPermissions, requiredPermission) => {
  if (!requiredPermission) return true; // no restriction
  return userPermissions?.includes(requiredPermission);
};