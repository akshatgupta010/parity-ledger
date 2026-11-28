const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const emailService = require("../services/email.service");

/**
 * - user register controller
 * - POST /api/auth/register
 */
async function userRegisterController(req, res) {
  const { email, password, name } = req.body;

  const userExists = await userModel.findOne({
    email: email,
  });

  if (userExists) {
    return res.status(400).json({
      message: "User already exists",
      status: "failed",
    });
  }

  const user = await userModel.create({
    email, password, name
  });

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "3d" });

  res.cookie("token", token);

  res.status(200).json({
    user: {
      _id: user._id,
      email: user.email,
      name: user.name,
    },
    token
  });

  await emailService.sendRegistrationEmail(user.email, user.name);
}

/**
 * - User Login Controller
 * - POST /api/auth/login
  */
async function userLoginController(req, res) {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email}).select("+password");

    if(!user) {
        return res.status(400).json({
            message: "User not found",
            status: "failed",
        })
    }

    const isPassowrdValid = await user.comparePassword(password);

    if(!isPassowrdValid) {
        return res.status(400).json({
            message: "Invalid password",
            status: "failed",
        })
    }

    res.cookie("token", token);

    res.status(200).json({
        user: {
            _id: user._id,
            email: user.email,
            name: user.name,
        },
        token,
    });
}

/**
 * - User Login Controller
 * - POST /api/auth/login
  */
async function userLogoutController(req, res) {
    const { email, password } = req.body;


}

module.exports = {
  userRegisterController,
  userLoginController,
  userLogoutController,
};