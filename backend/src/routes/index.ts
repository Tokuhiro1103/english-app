import express from "express";

import AuthenticationRouter from "./auth.js";
import UserRouter from "./userDummy.js";
import TestSessionRouter from "./testSession.js";
import WordRouter from "./word.js";

const router = express.Router();

router.use("/auth", AuthenticationRouter);
router.use("/user", UserRouter);
router.use("/testSession", TestSessionRouter);
router.use("/word", WordRouter);

export default router;