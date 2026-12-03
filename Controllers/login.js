import user_model from "../Models/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import jwt_secret from "../Configs/login_jwt.js";

const login = async (req, res) => {
    const { userId, password } = req.body;

    if (!userId || !password) {
        return res.status(400).json({
            msg: "userId and password are required",
        });
    }

    const user = await user_model.findOne({ userId });

    if (!user) {
        return res.status(400).json({
            msg: "userId passed is not valid",
        });
    }

    const isPasswordValid = bcrypt.compareSync(password, user.password);

    if (!isPasswordValid) {
        return res.status(400).json({
            msg: "wrong password",
        });
    }

    const token = jwt.sign({ id: user.userId }, jwt_secret.secret, {
        expiresIn: "2h",
    });

    console.log("user login successfully");

    return res.status(200).json({
        name: user.name,
        userId: user.userId,
        email: user.email,
        userType: user.userType,
        accessToken: token,
    });
};

export default login;