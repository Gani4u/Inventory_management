require("dotenv").config();
const express = require("express");
const cors = require("cors");

const riskRoutes = require("./routes/riskRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/risk", riskRoutes);

app.listen(process.env.PORT || 5000, () => {
  console.log("Server running on port 5000");
});