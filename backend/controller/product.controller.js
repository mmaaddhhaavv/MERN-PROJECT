import mongoose from "mongoose";
import Product from "../models/product.model.js";

export const getProducts = async (req,res)=>{
    try{
        const products = await Product.find({});
        res.status(200).json({success:true , data:products})
    }catch(error){
        console.log("edewde ",error);
        
    }
}

export const CreateProduct = async (req,res)=>{
    const product = req.body;

    if(!product.name || !product.price || !product.image){
        return res.status(400).json({success:false, message:"Give ALL DETIAL!!"})
    }

    const newProduct = new Product(product)

    try {
        await newProduct.save();
        res.status(201).json({success:true , data:newProduct})
    }catch(error){
        console.error("error ",error.message)
        res.status(500).json({success:false,message:"SERVER ERRRRROr"})

    }

}

export const UpdateProduct =async(req,res)=>{
    const {id} = req.params;
    const product = req.body;


    try {
        const updatedProduct =await Product.findByIdAndUpdate(id,product,{new:true})
        res.status(200).json({success : true , data:updatedProduct})

    } catch (error) {
        res.status(500).json({success:false, message:"Serrrrver error"})
    }
}

export const deleteProduct = async (req,res)=>{
    const {id} = req.params;
    // console.log(id);
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({success:false , message:"incorret id"})
    }

    try{
        await Product.findByIdAndDelete(id);
        res.status(200).json({success:true , message:"Product deleted"})
    }catch(error){
        res.status(500).json({success:false,message:"Server Error"})
    }

}