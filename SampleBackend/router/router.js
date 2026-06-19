import express from 'express'
import { login, signup, updateProfile, verifyToken, getCurrentUser } from '../controllers/userController.js';
import {addCategory,getCategories} from "../controllers/categoryController.js";
import {addTransaction,getTransactions,deleteTransaction,updateTransaction} from "../controllers/transactionController.js";
const router=express.Router();

router.put('/updateprofile', updateProfile);
router.post('/signup',signup)
router.post('/login',login)
router.get('/verify', verifyToken)
router.get('/me', getCurrentUser)

router.post("/addcategory", addCategory);
router.get("/getcategories/:id", getCategories);

router.post("/addtransaction", addTransaction);
router.get("/gettransactions/:id", getTransactions);

router.put("/updatetransaction/:id",updateTransaction);
router.delete("/deletetransaction/:id",deleteTransaction);

export default router;