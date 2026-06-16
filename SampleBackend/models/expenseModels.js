import mongoose from "mongoose";

const expenseSchema = mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    amount: {
        type: Number,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    type: {
        type: String,
        required: true
    },

    date: {
        type: Date,
        required: true
    },

    userEmail: {
        type: String,
        required: true
    }

});

const expense = mongoose.model("expenses", expenseSchema);

export default expense;