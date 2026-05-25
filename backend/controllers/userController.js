export async function getUser(req, res) {
  res.json(req.user);
}

export async function updateUser(req, res, next) {
  try {
    Object.assign(req.user, req.body);
    if (req.body.password) req.user.password = req.body.password;
    const updated = await req.user.save();
    res.json({
      _id: updated._id,
      name: updated.name,
      email: updated.email,
      avatarUrl: updated.avatarUrl,
      currency: updated.currency
    });
  } catch (error) {
    next(error);
  }
}
