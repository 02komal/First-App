const mongoose = require("mongoose");
const { timestamp } = require("rxjs");

const adminLogSchema = new mongoose.Schema({

    action: {
        type: String,
        required: true
    },

    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    event_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Event"
    },

    timestamp: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("AdminLog", adminLogSchema);