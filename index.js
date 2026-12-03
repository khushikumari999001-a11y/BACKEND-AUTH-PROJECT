import "dotenv/config";
import express from "express";
import app_config from "./Configs/app.config.js";
import DB_CONNECTION from "./Configs/db.config.js";
import adminConfig from "./Configs/admin.config.js";
import bcrypt from "bcryptjs";
import user_model from "./Models/user.js";
import signupRoute from "./Router/signup.js";
import productRoute from "./Router/product.js";

const app = express();

app.use(express.json());
app.use("/", signupRoute);
app.use("/create", productRoute);

async function ensureAdmin() {
    const existingAdmin = await user_model.findOne({ userType: "Admin" });

    if (existingAdmin) {
        console.log(`Admin already exists (userId: ${existingAdmin.userId})`);
        return;
    }

    if (!adminConfig.password) {
        console.warn(
            "ADMIN_PASSWORD not set in .env — default admin was not created. Set it and restart."
        );
        return;
    }

    if (!adminConfig.userId || !adminConfig.email || !adminConfig.name) {
        console.warn("Admin details incomplete in .env — skipping admin creation.");
        return;
    }

    const emailTaken = await user_model.findOne({ email: adminConfig.email });
    if (emailTaken) {
        console.log("Admin email already in use — skipping seed.");
        return;
    }

    try {
        const admin = await user_model.create({
            name: adminConfig.name,
            email: adminConfig.email,
            userId: adminConfig.userId,
            password: bcrypt.hashSync(adminConfig.password, 10),
            userType: "Admin",
        });

        console.log("Default admin created:", {
            name: admin.name,
            userId: admin.userId,
            email: admin.email,
            userType: admin.userType,
        });
    } catch (error) {
        console.error("Admin creation failed:", error.message);
    }
}

async function startServer() {
    await DB_CONNECTION();
    await ensureAdmin();

    app.listen(app_config.PORT, () => {
        console.log(`Server running on port ${app_config.PORT}`);
    });
}

startServer();