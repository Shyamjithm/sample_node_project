import "./dashboard.css";
import { useState, useEffect } from "react";
import expenseService from "../../services/expenseService";

function Dashboard() {

useEffect(() => {

    async function loadExpenses() {

        const response = await expenseService.getExpenses(user.email);

        if (response.success) {

            setExpenses(response.data);

        }

    }

    loadExpenses();

}, []);

const user = JSON.parse(localStorage.getItem("user"));

const [title, setTitle] = useState("");
const [amount, setAmount] = useState("");
const [category, setCategory] = useState("Food");
const [type, setType] = useState("Expense");
const [date, setDate] = useState("");

const [expenses, setExpenses] = useState([]);
    return (
        <div className="dashboard-container">

            <h1>Dashboard</h1>

            {/* Summary Cards */}
            <div className="summary-cards">

                <div className="card">
                    <h3>Total Income</h3>
                    <p>₹20,000</p>
                </div>

                <div className="card">
                    <h3>Total Expense</h3>
                    <p>₹12,500</p>
                </div>

                <div className="card">
                    <h3>Total Savings</h3>
                    <p>₹7,500</p>
                </div>

                <div className="card">
                    <h3>Transactions</h3>
                    <p>15</p>
                </div>

            </div>


            {/* Filters */}
            <div className="filter-section">

                <button>Daily</button>
                <button>Weekly</button>
                <button>Monthly</button>
                <button>Yearly</button>

            </div>


            {/* Date Selection */}
            <div className="date-section">

                <input type="date" />

                <input type="date" />

            </div>

            {/* Add Transaction */}
<div className="transaction-form">

    <h2>Add Transaction</h2>

    <input
    type="text"
    placeholder="Title"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
/>

    <input
    type="number"
    placeholder="Amount"
    value={amount}
    onChange={(e) => setAmount(e.target.value)}
/>

    <select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
>
        <option>Food</option>
        <option>Transport</option>
        <option>Utilities</option>
        <option>Entertainment</option>
        <option>Others</option>
    </select>

    <select
    value={type}
    onChange={(e) => setType(e.target.value)}
>
        <option>Expense</option>
        <option>Income</option>
    </select>

    <input
    type="date"
    value={date}
    onChange={(e) => setDate(e.target.value)}
/>

    <button
    onClick={async () => {

        const response = await expenseService.addExpense(
            title,
            amount,
            category,
            type,
            date,
            user.email
        );

        if (response.success) {

            alert("Transaction added successfully!");

            setTitle("");
            setAmount("");
            setCategory("Food");
            setType("Expense");
            setDate("");

        } else {

            alert(response.message);

        }

    }}
>
    Add Transaction
</button>

</div>


            {/* Categories */}
            <div className="category-section">

                <div className="category-card">Food</div>

                <div className="category-card">Transport</div>

                <div className="category-card">Utilities</div>

                <div className="category-card">Entertainment</div>

                <div className="category-card">Others</div>

            </div>


            {/* Charts */}
            <div className="chart-section">

                <div className="chart-box">
                    Pie Chart
                </div>

                <div className="chart-box">
                    Bar Chart
                </div>

            </div>

            {/* Recent Transactions */}

<div className="recent-transactions">

    <h2>Recent Transactions</h2>

    {expenses.map((item) => (

    <div className="transaction-item" key={item._id}>

        <span>{item.title}</span>

        <span>₹{item.amount}</span>

    </div>

))}

</div>

        </div>
    );
}

export default Dashboard;