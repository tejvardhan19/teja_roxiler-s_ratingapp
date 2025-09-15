const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    const token = req.header('Authorization')?.split(' ')[1]; // Extract token from Authorization header
    if (!token) {
        return res.status(401).json({ message: 'Access Denied. No token provided.' });
    }

    try {
        const secretKey = process.env.JWT_SECRET; // Ensure you have a secret key in your environment variables
        const verified = jwt.verify(token, secretKey); // Verify the token
        req.user = verified; // Attach user info to req.user
        next(); // Proceed to the next middleware or route handler
    } catch (err) {
        res.status(401).json({ message: 'Invalid Token.' });
    }
};

module.exports = verifyToken;