const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", require("./routes/authRoutes"));
app.use("/ecoin", require("./routes/ecoinRoutes"));

app.listen(4000, () => console.log("Server running on port 4000"));
