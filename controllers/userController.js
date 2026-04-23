const User = require("../models/User.js");

//get profile
const getProfile = async (req, res) => {
  const user = await User.findById(req.user._id).select("-password");

  if (!user) {
    return res.status(401).json({ message: "User not found" });
  }
  res.status(200).json(user);
};

const updateProfile = async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) {
    return res.status(401).json({ message: "User not found" });
  }

  user.name = req.body.name || user.name;
  //if image is uploaded
  if (req.file) {
    user.profilePic = req.file.path; //req.file.path is the path of the uploaded file;
  }
  const updatedUser = await user.save();
  res.status(200).json({
    _id: updatedUser._id,
    name: updatedUser.name,
    email: updatedUser.email,
    profilePic: `${req.protocol}://${req.get("host")}/${updatedUser.profilePic}`,
  });
};

module.exports = { getProfile, updateProfile };
