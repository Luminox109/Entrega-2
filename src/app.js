import express from "express";
import { engine } from "express-handlebars";
import { Server } from "socket.io";
import http from "http";
import viewsRouter from "./routes/views.router.js";
import productsRouter from "./routes/products.router.js";
import ProductManager from "./ProductManager.js";

//configuracion de express
const app = express();
const server = http.createServer(app);
const io = new Server(server);
const productManager = new ProductManager("./src/products.json");

//configuracion de middlewares
app.use( express.static("public") );
app.use( express.urlencoded({ extended: true }) );

//configuracion de handlebars
app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", "./src/views");

// Middleware para pasar io a las rutas
app.use((req, res, next) => {
    req.io = io;
    next();
});

//endpoints
app.use("/", viewsRouter);
app.use("/api/products", productsRouter);

//configuracion de socket.io
io.on("connection", (socket) => {
    console.log("Nuevo cliente conectado con ID:", socket.id);

    socket.on("addProduct", async (product) => {
        await productManager.addProduct(product);
        const products = await productManager.getProducts();
        io.emit("updateProducts", products);
    });

    socket.on("deleteProduct", async (id) => {
        await productManager.deleteProductById(id);
        const products = await productManager.getProducts();
        io.emit("updateProducts", products);
    });
});

//iniciar el servidor
server.listen(8080, () => {
    console.log("Servidor iniciado correctamente");
});