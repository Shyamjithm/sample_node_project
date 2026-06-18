import transaction from "../models/transactionModel.js";

export const addTransaction = async (req, res) => {

    try {

        const {
            user_id,
            category_id,
            title,
            type,
            amount,
            date
        } = req.body;

        const newTransaction = await transaction.create({

            user_id,
            category_id,
            title,
            type,
            amount,
            date

        });

        console.log("NEW TRANSACTION");
        console.log(newTransaction);

        res.status(201).json({

            success: true,
            data: newTransaction

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

export const getTransactions = async (req, res) => {

    try {

        const user_id = req.params.id;

        const transactions = await transaction.find({
            user_id
        }).populate("category_id");

        res.status(200).json({
            success: true,
            data: transactions
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

export const deleteTransaction = async (req, res) => {

    try {

        const id = req.params.id;

        await transaction.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: "Transaction deleted successfully"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

export const updateTransaction = async (req,res)=>{

    try{

        const id = req.params.id;

        const updatedTransaction =
        await transaction.findByIdAndUpdate(

            id,

            req.body,

            {new:true}

        );

        res.status(200).json({

            success:true,

            data:updatedTransaction

        });

    }

    catch(error){

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

}