const mongoose = require("mongoose");

const taskSchema = mongoose.Schema({
    title: String,
    description: String,
}, { timestamps: true });

const taskModel = mongoose.model("tasks", taskSchema);

module.exports = taskModel