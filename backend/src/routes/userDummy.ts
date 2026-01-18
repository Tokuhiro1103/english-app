import express from "express";
import controller from "../controllers/userDummy.js";
//import validMongoId from "../middlewares/validMongoId.js";


const router = express.Router();

router.route("/")
    .get(controller.getAllUsers)
    .post(controller.createUser);

router.route("/:id")
    .get(controller.getUserById)
    .put(controller.updateUser)
    .delete(controller.deleteUser);

export default router;
