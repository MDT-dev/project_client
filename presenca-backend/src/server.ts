import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./modules/auth/auth.routes";
import presencaRoutes from "./modules/presenca/presenca.routes";
import userRoutes from "./modules/user/user.routes";

dotenv.config();
const app = express();
app.set("trust proxy", true);
app.use(cors());
app.use(express.json());
app.use("/auth", authRoutes);
app.use("/presenca", presencaRoutes);
app.use("/user", userRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 rodando em http://localhost:${PORT}`));
