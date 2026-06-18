import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema({

    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    },

    category_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "category"
    },

    title: {
        type: String,
        required: true
    },

    type: {
        type: String,
        required: true
    },

    amount: {
        type: Number,
        required: true
    },

    date: {
        type: Date,
        required: true
    }

});

const transaction = mongoose.model(
    "transaction",
    transactionSchema
);

export default transaction;