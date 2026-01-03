const User = require("../models/User")

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body

    const user = new User({ name, email, password })
    await user.save()

    res.json({ message: "User registered" })
  } catch (err) {
    res.status(500).json({ error: "Registration failed" })
  }
}
