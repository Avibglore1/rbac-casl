import Unit from "../models/unit.model.js";

export async function updateUnit(req,res){
    try {
        const unit = await Unit.findById(req.params.id);
        unit.$locals.ability = req.ability;
        unit.name = req.body.name;
        await unit.save();
        res.json(unit);
    } catch (error) {
        res.status(403).json({error: error.message});
    }
}