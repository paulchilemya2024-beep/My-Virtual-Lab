// Session history contains private written answers and notebooks.
module.exports = function ownHistory(req, res, next) {
  if (!req.user?._id || String(req.user._id) !== req.params.userId) {
    return res.status(403).json({ error: 'You can only view your own history.' });
  }
  return next();
};
