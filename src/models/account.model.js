const mongoose = require("mongoose");

const accountUserSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: [true, "Account must be associated with a user"],
        index: true // Create an index on the user field for faster queries
    },
    status: {
        enum: {
            values: ["ACTIVE", "FROZEN", "CLOSED"],
            message: "Status can be either ACTIVE, FROZEN or CLOSED"
        }
    },
    currency: {
        type: String,
        required: [true, "Currency is required for creating an account"],
        default: "INR"
    } //Balance is never stored in database, it is calculated from the transactions 
}, {
    timestamps: true
})

accountSchema.index({ user: 1, status: 1 }) // Create a compound index on user and status for faster queries

const accountModel = mongoose.model("account", accountSchema)

module.exports = accountModel;