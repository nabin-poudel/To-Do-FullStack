const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
    title: String,
    description: String,
});

const userModel = mongoose.models.task || mongoose.model("user", userSchema);

module.exports = userModel;