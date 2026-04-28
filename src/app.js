import express from "express";
import unitRoutes from "./routes/unit.routes.js";
import authRoutes from "./auth/auth.routes.js";

const app = express();
app.use(express.json());

app.use((req,res,next)=>{
    req.user = {
        role: 'MANUFACTURER',
        participantId: 'M123'
    };
    next();
});

app.use('/units', unitRoutes);
app.use('/auth', authRoutes);

export default app