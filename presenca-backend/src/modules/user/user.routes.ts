import { Router } from "express";
import { adminOnly } from "../../middleware/role";
import { resetSenhaPadrao, promoteAdmin } from "./user.controller";

const router = Router();
router.use(adminOnly); // restrito a admins

router.post("/:id/reset", resetSenhaPadrao);
router.post("/:id/promote", promoteAdmin);

export default router;
