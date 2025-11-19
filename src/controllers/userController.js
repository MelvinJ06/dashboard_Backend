export const getProfile = async (req, res) => {
  res.json(req.user);
};

export const updateProfile = async (req, res) => {
  try {
    const user = req.user;
    user.name = req.body.name || user.name;

    if (req.body.password) user.password = req.body.password;

    const updated = await user.save();
    res.json({
      _id: updated._id,
      name: updated.name,
      email: updated.email
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
