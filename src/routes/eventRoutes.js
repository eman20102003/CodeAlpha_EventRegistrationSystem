import express from "express";

import { createEvent, getEvents, getEvent, updateEvent, deleteEvent,} from "../controllers/eventController.js";

import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";
import { eventValidation } from "../middleware/validation.js";

const router = express.Router();

router.get("/", getEvents);
router.get("/:id", getEvent);

router.post("/",auth,admin,eventValidation,createEvent);
router.put("/:id",auth,admin,eventValidation,updateEvent);
router.delete( "/:id", auth, admin, deleteEvent);

export default router;