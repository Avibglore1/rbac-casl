import { defineAbilitiesFor } from "./ability.js";

export function abilityMiddleware(req,res,next){
    req.ability = defineAbilitiesFor(req.user);
    next();
}