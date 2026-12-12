const mongoose = require("mongoose");

const taskSchema = mongoose.Schema({
    title: String,
    description: String,
});

const taskModel = mongoose.models.task ||
    mongoose.model("task", taskSchema);

module.exports = taskModel;