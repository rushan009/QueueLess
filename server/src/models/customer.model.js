import mongoose from "mongoose";

const CustomerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
    },
    phone: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true,
    },
    savedOrganizations: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Organization',
    }],
    isActive: {
        type: Boolean,
        default: true,
    }

}, { timestamps: true });

const Customer = mongoose.model("Customer", CustomerSchema);

export default Customer;