import express from "express";
const app = express();
import cors from "cors";

const PORT = 5000;

app.use(cors());
app.use(express.json()); 
app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  console.log("Received registration data:", { name, email, password });
  res.json({
    message: `User ${name} registered successfully with email ${email}`,
  });
});

app.listen(PORT, () => {
  console.log("Server is running on port 5000");
});
