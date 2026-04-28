import mongoose from "mongoose";

const unitSchema = new mongoose.Schema({
    name: String,
    currentOwner: String,
})

unitSchema.pre('save', function(next){
    const ability = this.$locals.ability;

    if(!ability.can('update', this)){
        return next(new Error('Unauthorised'));
    }

    next();
});

export default mongoose.model('Unit', unitSchema);