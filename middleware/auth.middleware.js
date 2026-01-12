export const isAuthenticated = (req, res, next) => {
  if (req.session && req.session.user) return next();
  req.flash('error', 'Please log in to continue');
  return res.redirect('/auth/login');
};

export const ensureAuthLocals = (req, res, next) => {
  res.locals.currentUser = req.session?.user || null;
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  next();
};
