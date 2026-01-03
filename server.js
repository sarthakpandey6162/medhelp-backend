const express = require("express")
const cors = require("cors")
require("dotenv").config()

const connectDB = require("./config/db")
connectDB()

const authRoutes = require("./routes/authRoutes")

const app = express()
app.use(cors())
app.use(express.json())

app.use("/api/auth", authRoutes)

app.get("/", (req, res) => {
  res.send("MedHelp backend running")
})

const PORT = process.env.PORT || 5000
app.listen(PORT, "0.0.0.0", () =>
  console.log("Server running on port " + PORT)
)
