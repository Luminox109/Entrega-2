import express from "express";
import ProductManager from "../ProductManager.js";
import uploader from "../../utils/uploader.js";

const productsRouter = express.Router();
const productManager = new ProductManager("../products.json");

productsRouter.get("/", async (req, res) => {
    const products = await productManager.getProducts();
    res.send({ products });
});

productsRouter.get("/:pid", async (req, res) => {
    const pid = req.params.pid;
    const product = await productManager.getProductById(pid);
    
    res.send({ product });
});

productsRouter.post("/", uploader.single("file"), async(req, res) => {
    const title = req.body.title;
    const price = parseInt (req.body.price);
    const thumbnail = "/img/" + req.file.filename;
    
    await productManager.addProduct( { title, price, thumbnail } );

    res.send({ message: "Product added" });
});

productsRouter.delete("/:pid", async (req, res) => {
    const pid = req.params.pid;
    await productManager.deleteProductById(pid);

    res.send({ message: "Product deleted" });
});

export default productsRouter;

