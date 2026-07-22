import { Router } from "express";
import * as TaxProfileController from "../controllers/taxprofile.controller";
import { verifyToken, createToken } from "../middleware/auth";

const router = Router();

router.get("/", verifyToken, TaxProfileController.getAll);

// router.get("/token", createToken);

router.post("/taxinfo", verifyToken, TaxProfileController.getAccountTaxInfo);

router.post("/profile", verifyToken, TaxProfileController.getSecurityProfile);

router.post("/verify", verifyToken, TaxProfileController.verifySecurityAnswer);

export default router;
