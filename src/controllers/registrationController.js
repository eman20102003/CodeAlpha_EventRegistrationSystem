import Registration from "../models/Registration.js";
import Event from "../models/Event.js";

export const registerEvent = async (req, res) => {
    try {
        const { eventId } = req.body;
        const event = await Event.findById(eventId);
        if (!event) {
            return res.status(404).json({
                success: false,
                message: "Event not found"
            });
        }
        if (event.registeredCount >= event.capacity) {
            return res.status(400).json({
                success: false,
                message: "Event is full"
            });
        }
        const alreadyRegistered = await Registration.findOne({
            user: req.user._id,
            event: eventId
        });

        if (alreadyRegistered) {
            return res.status(400).json({
                success: false,
                message: "Already registered"
            });
        }
        const registration = await Registration.create({
            user: req.user._id,
            event: eventId
        });
        event.registeredCount++;
        await event.save();
        res.status(201).json({
            success: true,
            data: registration
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


export const myRegistrations = async (req, res) => {
    try {
        const registrations = await Registration.find({
            user: req.user._id
        }).populate("event");
        res.json({
            success: true,
            count: registrations.length,
            data: registrations
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


export const cancelRegistration = async (req, res) => {
    try {
        const registration = await Registration.findById(req.params.id);
        if (!registration) {
            return res.status(404).json({
                success: false,
                message: "Registration not found"
            });
        }
        if (registration.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "Unauthorized"
            });
        }
        const event = await Event.findById(registration.event);
        event.registeredCount--;
        await event.save();
        await registration.deleteOne();
        res.json({
            success: true,
            message: "Registration cancelled"
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};