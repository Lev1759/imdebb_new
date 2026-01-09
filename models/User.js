import mongoose, { Schema } from "mongoose";

const userSchema = new Schema({
    fullName: {
        type: String,
        required: true,
        minlength: [4, "Full name should be at least 4 characters long"],
        maxlength: [30, "Full name should be less than 30 characters"],
    },
    email: {
        type: String,
        unique: true,
        required: true,
    },
    password: {
        type: String,
        required: false,
    },
    
    mobile: {
        type: String,
        reguire: false,

    },
    address: {
        type: String,
        reguire: false,

    },
    photoUrl: {
        type: String,
        reguire: false,

    },

    role: {
        type: String,
        default: "user",
    },
    forgotPasswordToken: String,
    forgotPasswordTokenExpiry: Date,

}, { timestamps: true });

const User = mongoose.models.User || mongoose.model('User', userSchema);

export default User;  
