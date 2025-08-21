import User from "../Models/user.schema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();

export const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const existingUser = await User.find({ email });
    if (!existingUser) {
      return res.status(400).json({
        status: false,
        message: `User with ${existingUser.email} mail id already exists`,
      });
    }
    const hashPassword = await bcrypt.hash(password, 10);
    console.log("hashPassword", hashPassword);
    const newUser = new User({ username, email, password: hashPassword });
    await newUser.save();
    res.status(200).json({ messege: "Register Successful", data: newUser });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Register Failed,Internal server error" });
  }
};
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ messege: "User Not Found" });
    }
    // res.status(200).json({ messege: "Login Successful", data: user });
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ messege: "Invalid password" });
    }
    const payload = {
      user: { id: user.id, role: user.role },
    };

    const token = jwt.sign(
      { userId: user._id },
       payload ,
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN,
      }
    );
    res
      .status(200)
      .json({ message: "User logged successfully", token, data: user });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "login Failed,Internal server error" });
  }
};

export const getuser = async (req, res) => {
  try {
    const getuser = await User.find(); //{}, { _id: 0, password: 0 }
    res
      .status(200)
      .json({ message: "data fetched successfully", data: getuser });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "there is no user here" });
  }
};
export const getuserinfo = async (req, res) => {
  try {
    const { user } = req;
    res.status(200).json({ user });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const forgetPassword = async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (!user) {
      return res.status(404).send({ message: "User not found" });
    }
    const token = Math.random().toString(36).slice(-8);
    user.resetPasswordToken = token;
    user.resetPasswordExpires = Date.now() + 3600000;
    await user.save();
    // // const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
    // //   expiresIn: process.env.JWT_EXPIRES_IN,
    // });
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.USER_MAIL,
        pass: process.env.USER_PASSWORD,
      },
    });
    const mailOptions = {
      from: process.env.USER_MAIL,
      to: req.body.email,
      subject: `Reset Password`,
      html: `<h1>Reset Your Password:${token}</h1>`,
    };
    transporter.sendMail(mailOptions, (err, info) => {
      if (err) {
        return res.status(500).send({ message: err.message });
      }

      res.status(200).send({ message: "Email sent" + info.response });
    });
  } catch (err) {
    console.log(err);
    res.status(500).send({ message: err.message });
  }
};
export const Resetpassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: Date.now() },
    });
    if (!user) {
      return res.status(404).json({ messege: "Invalid token" });
    }
    const hashPassword = await bcrypt.hash(password, 10);
    user.password = hashPassword;
    user.resetPasswordToken = null;
    user.resetPasswordExpires = null;
    await user.save();
    res.json({ message: "password reset successfull" });
  } catch (error) {
    res.status(500).send({ message: err.message });
  }
};
