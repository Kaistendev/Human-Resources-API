export const authorize = (roles = []) => {
  // roles param can be a single role string (e.g. 'ADMIN') or an array of roles (e.g. ['ADMIN', 'MANAGER'])
  if (typeof roles === 'string') {
    roles = [roles];
  }

  return (req, res, next) => {
    // If roles are specified, check if user has one of the allowed roles
    if (roles.length && !roles.includes(req.user.role)) {
      // User's role is not authorized
      return res.status(403).json({ message: 'Forbidden: You do not have the necessary permissions' });
    }

    // Authentication and authorization successful
    next();
  };
};
