import { Router } from "express";
import { getDomain, postDomain } from "../controllers/domain.controller";
import { validateInput } from "../middlewares/validation";

const router = Router();

router.get("/", getDomain);
router.post("/", validateInput, postDomain);

export default router;
