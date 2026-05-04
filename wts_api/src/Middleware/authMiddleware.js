// middleware/authMiddleware.js
import dotenv from 'dotenv'
import jwt from 'jsonwebtoken';
dotenv.config();
const secretKey = process.env.SECRET_KEY

function verifyToken(req, res, next) {
  const token = req.headers['authorization'];
  if (!token) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    const cleanToken = token.replace(/^Bearer\s/, '');
    jwt.verify(cleanToken, secretKey, (err, decoded) => {
      if (err) {
        console.log(err)
        return res.status(401).json({ message: 'Invalid token' });
      }

      req.user = decoded;
      next();
    });
  } catch (err) {
    console.log(err)
  }
}

export default verifyToken;
