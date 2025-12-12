const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = (req, res) => {
  const { email, password } = req.body;

  bcrypt.hash(password, 10, (err, hash) => {
    const sql = "INSERT INTO users (email, password) VALUES (?, ?)";
    db.query(sql, [email, hash], (err) => {
      if (err) return res.status(500).json({ msg: "Email already exists" });
      res.json({ msg: "Registered" });
    });
  });
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email = ?", [email], async (err, data) => {
    if (err || data.length === 0)
      return res.status(400).json({ msg: "Invalid credentials" });

    const user = data[0];
    const match = await bcrypt.compare(password, user.password);

    if (!match) return res.status(400).json({ msg: "Invalid credentials" });

    const token = jwt.sign({ id: user.id }, "secret123");

    res.json({ token });
  });
};
