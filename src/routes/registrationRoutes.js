import express from "express";
import auth from "../middleware/auth.js";
import {registerEvent,myRegistrations,cancelRegistration} from "../controllers/registrationController.js";


const router = express.Router();


router.post("/", auth, registerEvent);
router.get("/", auth, myRegistrations);
router.delete("/:id", auth, cancelRegistration);

export default router;