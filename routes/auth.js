// api/v1/routes/auth.js
const express = require("express");
const { login, register } = require("../controllers/authController");
const router = express.Router();

const token = jwt.sign(
  { id: user.id, email: user.email },
  process.env.JWT_SECRET,
  { expiresIn: process.env.JWT_EXPIRES_IN }
)


router.post("/auth/login", login);
router.post('/auth/register', register);



module.exports = router;
