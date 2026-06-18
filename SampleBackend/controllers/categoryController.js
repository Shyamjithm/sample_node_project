import category from "../models/categoryModel.js";

export const addCategory = async (req, res) => {

    try {

        const { user_id, name, type } = req.body;

        const newCategory = await category.create({
            user_id,
            name,
            type
        });

        console.log("CATEGORY CREATED");
        console.log(newCategory);

        res.status(201).json({
            success: true,
            data: newCategory
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const getCategories = async (req, res) => {

    try {

        const user_id = req.params.id;

        const categories = await category.find({
            user_id
        });

        res.status(200).json({
            success: true,
            data: categories
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};