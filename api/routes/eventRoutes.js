const express = require('express');
const router = express.Router();
const Event = require('../models/event');
const eventController = require('../controllers/eventController');
const AdminLog = require('../models/AdminLog');
const auth = require('../middleware/authMiddleware');

router.post('/create', eventController.createEvent);
router.get('/', eventController.getAllEvents);
router.delete('/:id', eventController.deleteEvent);

router.post("/", auth, async (req, res) => {
    try {
        const event = new Event({
            ...req.body,
            created_by: req.user.id
        });

        await event.save();

        await AdminLog.create({
            action: "Created Event",
            created_by: req.user.id,
            event_id: event._id
        });

        res.status(201).json(event);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get("/", async (req, res) => {
    const events = await Event.find().populate("created_by", "name email role");
    res.json(events);
});
module.exports = router;