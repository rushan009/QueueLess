import app from "./src/app.js";
import connectDB from "./src/utils/db.js";

import { configDotenv } from "dotenv";

configDotenv();


const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});