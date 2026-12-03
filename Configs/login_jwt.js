const jwtSecret = {
    secret: process.env.JWT_SECRET || "change-this-jwt-secret-in-env",
};

export default jwtSecret;