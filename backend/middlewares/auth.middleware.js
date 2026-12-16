const jwt = require('jsonwebtoken');
const Auth = require('../modules/auth.modules');

const protect = async (req, res, next) => {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith('Bearer ')) {
        return res.status(401).json({ message: "Authorization token required" });
    }

    const token = authorization.slice('Bearer '.length);

    try {
        const secret = process.env.JWT_SECRET || process.env.JWT_TOKEN;
        const decode = jwt.verify(token, secret);
        const user = await Auth.findById(decode.id).select('name');

        if (!user) {
            return res.status(401).json({ message: "User not found" });
        }

        req.user = {
            id: user._id.toString(),
            name: user.name
        };
        return next();
    } catch (error) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
};

module.exports = protect;
