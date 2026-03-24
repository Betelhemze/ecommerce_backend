import express from "express"
import authRoute from "./routes/authRoute.js"

const app = express();

//middleware
app.use(express.json());

app.use("/api/auth", authRoute);

export default app;