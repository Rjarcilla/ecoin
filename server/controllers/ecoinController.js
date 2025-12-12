const db = require("../config/db");

exports.getBalance = (req, res) => {
  const userId = req.user.id;

  db.query(
    "SELECT balance FROM ecoins WHERE user_id = ?",
    [userId],
    (err, data) => {
      if (data.length === 0) return res.json({ balance: 0 });
      res.json({ balance: data[0].balance });
    }
  );
};

exports.buyCoins = (req, res) => {
  const userId = req.user.id;
  const amount = parseInt(req.body.amount);

  db.query(
    "SELECT balance FROM ecoins WHERE user_id = ?",
    [userId],
    (err, data) => {
      let newBalance = amount;

      if (data.length > 0) {
        newBalance = data[0].balance + amount;

        db.query(
          "UPDATE ecoins SET balance = ? WHERE user_id = ?",
          [newBalance, userId]
        );
      } else {
        db.query(
          "INSERT INTO ecoins (user_id, balance) VALUES (?, ?)",
          [userId, amount]
        );
      }

      res.json({ newBalance });
    }
  );
};
