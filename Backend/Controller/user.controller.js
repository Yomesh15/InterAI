import User from "../Models/user.model.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

export const RegisterUser = async (req, res) => {
  try {
    const { name, email, password } = req.body


    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields required!" })
    }

    const existuser = await User.findOne({ email })

    if (existuser) {
      return res.status(400).json({ message: "User Already Exists!" })
    }


    const hashedPassword = await bcrypt.hash(password, 10)


    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
    })

    const token = jwt.sign(
      { id: newUser._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    )

    return res.status(201).json({
      message: "User Registered Successfully",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
      },
      token,
    })

  } catch (error) {
    console.log(error)
    return res.status(500).json({ message: "Register User Error!" })
  }
}



export const LoginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

  
    if (!email || !password) {
      return res.status(400).json({ message: "All fields required!" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found!" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials!" });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      token,
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Login Error!" });
  }
};