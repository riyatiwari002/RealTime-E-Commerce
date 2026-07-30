import userModel from "../models/User.js";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/tokenHelper.js";

const Register = async (req, res) => {
  try {
    const { name, email, address, password, confirmPassword } = req.body;
    if (password !== confirmPassword) {
      return res.status(400).json({
        status: 400,
        message: "Password and Confirm Password must be same",
      });
    }

    const createNewUser = new userModel({
      name,
      email,
      address,
      password,
    });
    await createNewUser.save();
    return res.status(201).json({
      status: 201,
      message: "Registered Successfully",
      data: createNewUser,
    });
  } catch (error) {
    return res.status(500).json({
      status: 500,
      message: error.message,
      
    });
  }
};

const Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        status: 400,
        message: "all fields are required",
      });
    }
    const existingUser = await userModel.findOne({ email });

    if (!existingUser) {
      return res.status(400).json({
        status: 404,
        message: "user not found",
      });
    }

    const isMatch = await bcrypt.compare(password, existingUser.password);
    if (!isMatch) {
      return res.status(400).json({
        status: 401,
        message: "Incorrect Password",
      });
    }
   
    const token = generateToken(existingUser);
    res.status(200).json({
      status: 200,
      message: "Login successfully",
      token: token,
      user: {
        _id: existingUser._id,
        name: existingUser.name,
        email: existingUser.email,
        address: existingUser.address,
        role: existingUser.role,
        status: existingUser.status,
      },
    });
  } catch (error) {
    return res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const updateUserInfo = async (req, res) => {
  try {
    const id = req.params.id;
    const { name, email, address } = req.body;

    if (!name && !email && !address && !password) {
      return res.status(400).json({
        status: 400,
        message: "At least one field is required",
      });
    }
    const existingUser = await userModel.findById(id);
    if (!existingUser) {
      return res.status(404).json({
        status: 404,
        message: "user not found",
      });
    }
    const updatedFields = {
      name: name ? name : existingUser.name,
      email: email ? email : existingUser.email,
      address: address ? address : existingUser.address,
    };

    const userInfo = await userModel.findByIdAndUpdate(id, updatedFields, {
      new: true,
    });
    res.status(200).json({
      status: 200,
      message: "Profile updated Successfully",
      userInfo: userInfo,
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const getLoginUserInfo = async (req, res) => {
  try {
    const userId = req.params.id;
    const userInfo = await userModel.findById(userId);
    if (!userInfo) {
      return res.status(404).json({
        status: 400,
        message: "user not found",
      });
    }
    return res.status(200).json({
      status: 200,
      user: {
        name: userInfo.name,
        email: userInfo.email,
        address: userInfo.address,
      },
    });
  } catch (error) {
    return res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const updatePassword = async (req, res) => {
  try {
    const id = req.params.id;
    const { oldPassword, newPassword, confirmPassword } = req.body;
    const existingUser = await userModel.findById(id);
    if (!existingUser) {
      return res.status(404).json({
        status: 404,
        message: "User not found",
      });
    }
    if (req.user.id !== id) {
      return res.status(403).json({
        status: 403,
        message: "UnAuthorised access",
      });
    }
    const isMatch = await bcrypt.compare(oldPassword, existingUser.password);
    if (!isMatch) {
      return res.status(401).json({
        status: 401,
        message: "Incorrect password",
      });
    }
    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        status: 400,
        message: "Password must be same",
      });
    }
    const salt = 12;
    const hashedPassword = await bcrypt.hash(newPassword, salt);
    const updateExitingUserPassword = await userModel.findByIdAndUpdate(
      id,
      { password: hashedPassword },
      { new: true }
    );
    if (updateExitingUserPassword) {
      return res.status(200).json({
        status: 200,
        message: "password updated successfully",
        user: updateExitingUserPassword,
      });
    }
  } catch (error) {
    return res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};
export { Register, Login, updateUserInfo, getLoginUserInfo, updatePassword };
