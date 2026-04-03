const jwt = require('jsonwebtoken');
const mockData = require('../utils/mockData');

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Get user from token
      const user = mockData.findUserById(decoded.id);
      if (!user) {
         return res.status(401).json({ message: 'Not authorized, user not found' });
      }
      
      req.user = user;
      next();
    } catch (error) {
      console.error(error);
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    if (!res.headersSent) {
      res.status(401).json({ message: 'Not authorized, no token' });
    }
  }
};

module.exports = { protect };
