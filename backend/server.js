import express from 'express';
import dotenv from 'dotenv';
import path from "path";
import { connectDB } from './cofig/db.js';
// import Product from './models/product.model.js';
// import mongoose from 'mongoose';
import ProductRoutes from './routes/product.route.js';


dotenv.config()
const app = express();

const PORT =process.env.PORT || 5000;

const __dirname = path.resolve();

app.use(express.json())
app.use('/api/products',ProductRoutes)

if(process.env.NODE_ENV==="production"){
    app.use(express.static(path.join(__dirname,'/frontend/dist')))

    app.get("/*" ,(req,res) =>{
        res.sendFile(path.resolve(__dirname,'frontend','dist','index.html'))
    })
}

app.listen(PORT, () =>{
    connectDB();
    console.log("server started http://localhost:5000 hi");
})
// PT1rrqpUX8oNYf9m