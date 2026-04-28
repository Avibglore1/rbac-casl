import express from "express";
import { defineAbilitiesFor } from "./ability.js";

const router = express.Router();

router.get('/abilities', (req,res)=>{
    const ability = defineAbilitiesFor(req.user);
    res.json(ability.rules);
});

export default router;