// server/models/Address.js

import mongoose from 'mongoose';

const AddressSchema = new mongoose.Schema({
    // Store the Clerk userId as the string ID
    userId: { type: String, required: true }, 
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    country: { type: String, required: true },
    zipcode: { type: String, required: true },
    phone: { type: String, required: true },
}, { timestamps: true });

const Address = mongoose.model("Address", AddressSchema);

export default Address;