import user from '../models/usermodels.js';
import category from "../models/categoryModel.js";

export const signup = async (req, res) => {
    try {

        const { name, dob, phone, email, username, password } = req.body;

        if (!name || !dob || !phone || !email || !username || !password) {
            return res.status(400).json({
                success: false,
                message: "Please enter all fields"
            });
        }

        const existuser = await user.findOne({ email });

        if (existuser) {
            return res.status(400).json({
                success: false,
                message: "User already exists"
            });
        }

        const User = await user.create({
            name,
            dob,
            phone,
            email,
            username,
            password
        });

        await category.create([
    {
        user_id: User._id,
        name: "Food",
        type: "Expense"
    },
    {
        user_id: User._id,
        name: "Transport",
        type: "Expense"
    },
    {
        user_id: User._id,
        name: "Utilities",
        type: "Expense"
    },
    {
        user_id: User._id,
        name: "Entertainment",
        type: "Expense"
    },
    {
        user_id: User._id,
        name: "Others",
        type: "Expense"
    }
]);

        console.log(User);

        res.status(201).json({
            success: true,
            message: "Successful signup",
            data: User
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
export const login = async (req, res) => {

    try {

        const { username, password } = req.body;

        console.log("===== LOGIN ATTEMPT =====");
        console.log("Username:", username);
        console.log("Password:", password);

        const existUser = await user.findOne({ username });

        if (!existUser || existUser.password !== password) {

            console.log("User not found!");

            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        
        console.log("Login successful!");
        console.log(existUser);

       res.status(200).json({
    success: true,
    message: "Login successful",
    data: existUser
});

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const updateProfile = async (req, res) => {

    try {
        console.log(req.body);
        const { email, name, dob, phone, username,password } = req.body;

        const updatedUser = await user.findOneAndUpdate({ email },
            {
                name,
                dob,
                phone,
                username,
                password
            },
            { new: true }
        );

        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            data: updatedUser
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};