// Check if user has admin role
exports.isAdmin = (req, res, next) => {
  if (req.userRole !== "admin") {
    return res.status(403).json({ message: "Access denied. Admin required." });
  }
  next();
}

// Check if user has admin or moderator role
exports.isAdminOrModerator = (req, res, next) => {
  if (!["admin", "moderator"].includes(req.userRole)) {
    return res
      .status(403)
      .json({ message: "Access denied. Admin or moderator required." });
  }
  next();
};

// Check if user owns the resource
exports.isOwner = (model) => async (req, res, next) => {
  try {
    const resource = await model.findById(req.params.id);
    
    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    // Allow if user owns the resource or is admin
    if (resource.user.toString() !== req.userId && req.userRole !== 'admin') {
      return res.status(403).json({ 
        message: 'Access denied. You do not own this resource.' 
      });
    }

    // Attach resource to request for later use
    req.resource = resource;
    next();
  } catch (error) {
    console.error('Ownership check error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Role-based access control
exports.hasPermission = (...requiredRoles) => {
  return (req, res, next) => {
    if (!requiredRoles.includes(req.userRole)) {
      return res.status(403).json({
        message: `Access denied. Required roles: ${requiredRoles.join(", ")}`,
      });
    }
    next();
  };
};