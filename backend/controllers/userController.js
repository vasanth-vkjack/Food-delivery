import userModel from "../modals/userModal.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";

//LOGIN FUNTION
// const loginuser = async (req, res) => {
//   const { email, password } = req.body;

//   try {
//     const user = await userModel.findOne({ email });
//     if (!user) {
//       return res.json({ success: false, message: "User Doesn't Exists" });
//     }

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       return res.json({ success: false, message: "Invalid Creds" });
//     }

//     const token = createToken(user._id);
//     return res.json({ success: true, token });
//   } catch (error) {
//     console.log(error);
//     res.json({ success: false, message: "Error" });
//   }
// };

const loginuser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await userModel.findOne({ email });
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User Doesn't Exist" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid Credentials" });
    }

    const token = createToken(user._id);
    return res.status(200).json({ success: true, token });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

//CREATE A TOKEN
const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET);
};

//REGISTER FUNCTION
// const registerUser = async (req, res) => {
//   const { username, password, email } = req.body;

//   try {
//     const exists = await userModel.findOne({ email });
//     if (exists) {
//       return res.json({ success: false, message: "User Already Exists" });
//     }

//     //VALIDATION
//     if (!validator.isEmail(email)) {
//       return res.json({
//         success: false,
//         message: "Please Enter a valid Email",
//       });
//     }

//     if (password.length < 8) {
//       return res.json({
//         success: false,
//         message: "Please Enter a Strong Password",
//       });
//     }

//     //IF EVERYTHING WORKS
//     const slat = await bcrypt.genSalt(10);
//     const hashedPassword = await bcrypt.hash(password, slat);

//     //NEW USER
//     const newUser = new userModel({
//       username: username,
//       email: email,
//       password: hashedPassword,
//     });

//     const user = await newUser.save();

//     const token = createToken(user._id)
//     res.json({ seccess: true, token });
//   } catch (error) {
//     console.log(error);
//     res.json({ success: false, message: "Error" });
//   }
// };

const registerUser = async (req, res) => {
  const { username, password, email } = req.body;

  try {
    const exists = await userModel.findOne({ email });
    if (exists) {
      return res
        .status(400)
        .json({ success: false, message: "User Already Exists" });
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({
        success: false,
        message: "Please Enter a valid Email",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new userModel({
      username,
      email,
      password: hashedPassword,
    });

    const user = await newUser.save();

    const token = createToken(user._id);
    res.status(201).json({ success: true, token });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export { loginuser, registerUser };
