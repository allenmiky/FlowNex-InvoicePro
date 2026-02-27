const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { clientsRouter } = require("./routes/clients");

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/health", (_, res) => {
  res.json({ ok: true });
});

app.use("/api/clients", clientsRouter);

app.listen(port, () => {
  console.log(`Backend server running on http://localhost:${port}`);
});
