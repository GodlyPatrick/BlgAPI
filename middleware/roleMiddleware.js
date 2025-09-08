export const isAdmin = (req, res, next) => {
  if (req.user && (req.user.role === "admin" || req.user.role === "superAdmin")) return next();
  return res.status(403).json({ message: "Admin access required ⚠" });
};

export const isSuperAdmin = (req, res, next) => {
  if (req.user && req.user.role === "superAdmin") return next();
  return res.status(403).json({ message: "Super Admin access required ⚠" });
};
