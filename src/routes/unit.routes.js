import express from "express";
import { updateUnit } from "../controllers/unit.controller.js";
import { abilityMiddleware } from "../auth/ability.middleware.js";

const router = express.Router();

router.put('/:id', abilityMiddleware, updateUnit);

export default router;