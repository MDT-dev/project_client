import router from "./presenca.controller";
import { autenticar } from "../../middleware/auth";
import { validarIP } from "../../middleware/ip";
import { Router } from "express";

const r = Router();
r.use(autenticar, validarIP);
r.use(router);
export default r;
