
import e from "express";
import mongoose from "mongoose";

const OrganizationSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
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
    address: {
        type: String,
        required: true,
    },
    settings: {
        type: Object,
        default: {},
    },
    subscription:{
        plan:{
            type: String,
            enum: ['free', 'basic', 'premium'],
            default: 'free',
        },
        status:{
            type: String,
            enum: ['active', 'inactive', 'canceled'],
            default: 'active',
        },
        startDate:{
            type: Date,
        },
        endDate:{
            type: Date,
        }

    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const Organization = mongoose.model("Organization", OrganizationSchema);

export default Organization;