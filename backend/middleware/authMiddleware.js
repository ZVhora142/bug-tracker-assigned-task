const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
    const header = req.headers["authorization"];
    if (!header) return res.status(401).json({ message: "Authorization header missing" });

    const token = header.split(" ")[1];
    if (!token) return res.status(401).json({ message: "Token missing" });

    try {
        const decoded = jwt.verify(token, "mySecretKey");
        req.user = {id:decoded.id};
        next();
    } catch (err) {
        res.status(401).json({ message: "Invalid token" });
    }
};
