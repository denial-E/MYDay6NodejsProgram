import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();
export const authMiddleware = async (req, res, next) => {
  const token = req.header("Authorization").split(" ")[1];

  if (!token) {
    return res
      .status(401)
      .json({ message: "NO token provided,authoriztion denied!!!" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    console.log("req.user", req.user);
    if (req.user.role !== "admin") {
      return res.status(403).json({ msg: "Access denied" });
    }
    next();
  } catch (error) {
    res.status(400).json({ error: "token is invalid" });
  }
};
