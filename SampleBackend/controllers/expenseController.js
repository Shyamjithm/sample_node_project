import expense from "../models/expenseModels.js";

export const addExpense = async (req, res) => {

    try {

        const {
            title,
            amount,
            category,
            type,
            date,
            userEmail
        } = req.body;

        // check empty fields
        if (
            !title ||
            !amount ||
            !category ||
            !type ||
            !date ||
            !userEmail
        ) {

            return res.status(400).json({
                success: false,
                message: "Please fill all fields"
            });

        }

        // create expense
        const newExpense = await expense.create({
            title,
            amount,
            category,
            type,
            date,
            userEmail
        });

        // show in backend terminal
        console.log("===== NEW TRANSACTION =====");
        console.log(newExpense);

        // send response
        res.status(201).json({
            success: true,
            message: "Transaction added successfully",
            data: newExpense
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

export const getExpenses = async (req, res) => {

    try {

        const email = req.params.email;

        const expenses = await expense.find({
            userEmail: email
        });

        res.status(200).json({
            success: true,
            data: expenses
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};