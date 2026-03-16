import express from "express";
import { 
    create, 
    getAllUsers, 
    update, 
    deleteUser, 
    getUserById 
} from "../controller/userController.js";

const route = express.Router();

route.post("/create", create);
route.get("/getall", getAllUsers);
route.get("/getone/:id", getUserById);
route.put("/update/:id", update);
route.delete("/delete/:id", deleteUser);

export default route;