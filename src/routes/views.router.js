import express from "express";
import ProductManager from "../ProductManager.js";

const viewsRouter = express.Router();
const productManager = new ProductManager("../products.json");

//endpoints
viewsRouter.get("/", async(req, res)=>{  
    const products = await productManager.getProducts();
    res.render("home", { products } );
});

// Ruta para el formulario de carga de productos
viewsRouter.get("/realtimeproducts", async(req, res)=>{
    try {
        const products = await productManager.getProducts();
        // Aqui renderizamos la nueva vista que tendrá la lógica de sockets
        res.render("realTimeProducts", { products: products });
    } catch (error) {
        console.error("Error al obtener productos para realtimeproducts:", error.message);
        res.status(500).send("Error interno del servidor.");
    }
});

viewsRouter.get("/dashboard", async(req, res)=>{
    const user = { username: "AlexandroDev07", isAdmin: true };
    const products = await productManager.getProducts();

    res.render("dashboard", { products, user });
});

export default viewsRouter;