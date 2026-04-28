import app from "./app.js";
import mongoose from "mongoose";

const PORT = 3000;

async function startServer(){
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/rbac-demo');
        console.log('✅ MongoDB connected');

        app.listen(PORT, ()=>{
            console.log(`🚀 Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('❌ Error starting server:', error)
    }
}

startServer();