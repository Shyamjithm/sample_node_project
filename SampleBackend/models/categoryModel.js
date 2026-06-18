import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({

    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    },

    name: {
        type: String,
        required: true
    },

    type: {
        type: String,
        required: true
    }

});

const category = mongoose.model(
    "category",
    categorySchema
);

export default category;