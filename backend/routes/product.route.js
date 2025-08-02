import express from "express";
// import mongoose from "mongoose";
// import Product from "../models/product.model.js";
import { CreateProduct, deleteProduct, getProducts, UpdateProduct } from "../controller/product.controller.js";

const router = express.Router()


router.get('/', getProducts)

router.put('/:id',UpdateProduct )

router.post('/',CreateProduct)

router.delete("/:id",deleteProduct)
export default router;
