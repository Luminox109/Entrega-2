import multer from "multer";

const storage = multer.diskStorage({
    destination: (req, file, callback) => {
        callback(null, "./public/img");
    },
    filename: (req, file, callback) => {
        const newFilname = Date.now() + "-" + file.originalname;
        callback(null, newFilname);
    }
});

//creamos el middleware
const uploader = multer( { storage } );
export default uploader;