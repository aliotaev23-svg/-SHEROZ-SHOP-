
const express = require("express");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("SHEROZ SHOP SERVER ONLINE");
});

app.get("/api/player/:id", async (req, res) => {
  const id = req.params.id;

  if (!/^\d{5,20}$/.test(id)) {
    return res.status(400).json({
      error: "Invalid Player ID"
    });
  }

  res.status(503).json({
    error: "Free Fire nickname lookup is not connected yet"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("Server started on port " + PORT);
});
