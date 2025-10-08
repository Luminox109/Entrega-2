import crypto from "crypto";
import fs from "fs/promises";

class ProductManager{
    
    constructor(){
        this.pathFile = "./src/products.json";
    }

    generatenewId(){
        return crypto.randomUUID();
    }

    async addProduct(newProduct){
        try {
            // recuperar los productos
            const fileData = await fs.readFile( this.pathFile, "utf-8");
            const products = JSON.parse(fileData);
            
            const newId = this.generatenewId();

            //crearemos un nuevo producto y lo pusheamos al array de products
            const   product = {id: newId,...newProduct};
            products.push(product);
            //guardamos los productos en el json
            await fs.writeFile( this.pathFile, JSON.stringify(products, null, 3), "utf-8" );

            return  products;
        } catch (error) {
            throw new Error("Error al añadir un nuevo producto"+error.message);
        }
    }

    async getProducts(){
        try {
         const fileData = await fs.readFile( this.pathFile, "utf-8");
         const products = JSON.parse(fileData);   
         
         return products;
        } catch (error) {
            throw new Error("Error al leer los productos"+error.message);
        }
    }

   async setProductById(productId, updates){
    try {
        const fileData = await fs.readFile( this.pathFile, "utf-8");
        const products = JSON.parse(fileData);  
        
        const indexProduct = products.findIndex ( product => product.id === productId );
        if( indexProduct === -1 ) throw new Error ( "El producto no existe" );

        products[indexProduct] = { ...products[indexProduct], ...updates };
        await fs.writeFile( this.pathFile, JSON.stringify(products, null, 3), "utf-8" );
        return products;
    } catch (error) {
        throw new Error("Error al actualizar el producto"+error.message);
    }

    }

    async deleteProductById(productId){
        try {
        const fileData = await fs.readFile( this.pathFile, "utf-8");
        const products = JSON.parse(fileData);
        
        const filtreredProduct = products.filter( product => product.id !== productId );
        await fs.writeFile( this.pathFile, JSON.stringify(filtreredProduct, null, 3), "utf-8" );

        return filtreredProduct;            
        } catch (error) {
            throw new Error("Error al eliminar el producto"+error.message);
        }
    }
    async getProductById(pid){
    const fileData = await fs.readFile(this.pathFile, "utf-8");
    const products = JSON.parse(fileData);

    return products.find(product => product.id == pid);
    }
}

export default ProductManager;