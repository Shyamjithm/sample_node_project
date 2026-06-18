import "./dashboard.css";
import { useState, useEffect } from "react";
import categoryService from "../../services/categoryService";
import transactionService from "../../services/transactionService";

import {
    Chart as ChartJS,
    ArcElement,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend
} from "chart.js";

import { Pie, Bar } from "react-chartjs-2";

ChartJS.register(
    ArcElement,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend
);

function Dashboard() {
    const user = JSON.parse(localStorage.getItem("user"));

    const [categories, setCategories] = useState([]);
    const [transactions, setTransactions] = useState([]);
    const [editId, setEditId] = useState(null);

    // Filter states
    const [search, setSearch] = useState("");
    const [filterType, setFilterType] = useState("All");
    const [timeframe, setTimeframe] = useState("All");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    // Form states
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [date, setDate] = useState("");
    const [type, setType] = useState("Expense");
    const [categoryId, setCategoryId] = useState("");

    const [selectedCategory, setSelectedCategory] = useState("All");

    // Re-fetch transactions helper to sync UI state
    async function loadTransactions() {
        const response = await transactionService.getTransactions(user._id);
        if (response.success) {
            setTransactions(response.data);
        }
    }

    useEffect(() => {
        async function loadCategories() {
            const response = await categoryService.getCategories(user._id);
            if (response.success) {
                setCategories(response.data);
                if (response.data.length > 0) {
                    setCategoryId(response.data[0]._id);
                }
            }
        }
        loadCategories();
        loadTransactions();
    }, []);



    // Advanced search, type, and timeline filter logic
    const filteredTransactions = transactions.filter((item) => {
        const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
        const matchesType = filterType === "All" || item.type === filterType;

        let matchesDate = true;
        const itemDate = new Date(item.date);

        if (startDate) {
            matchesDate = matchesDate && itemDate >= new Date(startDate);
        }
        if (endDate) {
            const endThreshold = new Date(endDate);
            endThreshold.setHours(23, 59, 59, 999);
            matchesDate = matchesDate && itemDate <= endThreshold;
        }

        if (timeframe !== "All") {
            const now = new Date();
            const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());

            if (timeframe === "Daily") {
                matchesDate = matchesDate && itemDate >= startOfToday;
            } else if (timeframe === "Weekly") {
                const oneWeekAgo = new Date(startOfToday.getTime() - 7 * 24 * 60 * 60 * 1000);
                matchesDate = matchesDate && itemDate >= oneWeekAgo;
            } else if (timeframe === "Monthly") {
                const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
                matchesDate = matchesDate && itemDate >= startOfMonth;
            } else if (timeframe === "Yearly") {
                const startOfYear = new Date(now.getFullYear(), 0, 1);
                matchesDate = matchesDate && itemDate >= startOfYear;
            }
        }

        return matchesSearch && matchesType && matchesDate;
    });

    // Summary calculations
    const totalIncome = filteredTransactions.filter(item => item.type === "Income").reduce((sum, item) => sum + item.amount, 0);
    const totalExpense = filteredTransactions.filter(item => item.type === "Expense").reduce((sum, item) => sum + item.amount, 0);
    const totalSavings = totalIncome - totalExpense;
    const totalTransactions = filteredTransactions.length;

    const handleFormSubmit = async () => {
        if (!title || !amount || !date || !categoryId) {
            alert("Please fill in all transaction fields.");
            return;
        }

        let response;
        const payload = {
            user_id: user._id,
            category_id: categoryId,
            title,
            amount: Number(amount),
            type,
            date
        };

        if (editId) {
            response = await transactionService.updateTransaction(editId, payload);
        } else {
            response = await transactionService.addTransaction(
                user._id, categoryId, title, type, Number(amount), date
            );
        }

        if (response.success) {
            alert(editId ? "Transaction updated successfully!" : "Transaction added successfully!");
            await loadTransactions();
            setTitle("");
            setAmount("");
            setDate("");
            setEditId(null);
            if (categories.length > 0) setCategoryId(categories[0]._id);
        } else {
            alert(response.message || "An error occurred.");
        }
    };



    const pieData = {

        labels: categories.map(item => item.name),

        datasets: [
            {
                data: categories.map(category => {

                    return filteredTransactions
                        .filter(
                            t => t.category_id?._id === category._id
                        )
                        .reduce(
                            (sum, t) => sum + t.amount,
                            0
                        );

                }),

                backgroundColor: [
                    "#FFD60A",
                    "#FF595E",
                    "#1982C4",
                    "#8AC926",
                    "#6A4C93"
                ]
            }
        ]
    };



    const barData = {

        labels: ["Income", "Expense"],

        datasets: [
            {

                label: "Amount",

                data: [
                    totalIncome,
                    totalExpense
                ],

                backgroundColor: [
                    "#00e676",
                    "#ff4d4d"
                ]

            }
        ]
    };





    return (
        <div className="dashboard-container">
            <h1>Dashboard</h1>
            <h3>Welcome, {user.name} 👋</h3>

            {/* Summary Cards */}
            <div className="summary-cards">
                <div className="card">
                    <h3>Total Income</h3>
                    <p className="income-amount">₹{totalIncome}</p>
                </div>
                <div className="card">
                    <h3>Total Expense</h3>
                    <p className="expense-amount">₹{totalExpense}</p>
                </div>
                <div className="card">
                    <h3>Total Savings</h3>
                    <p className={totalSavings >= 0 ? "income-amount" : "expense-amount"}>
                        {totalSavings >= 0 ? `₹${totalSavings}` : `-₹${Math.abs(totalSavings)}`}
                    </p>
                </div>
                <div className="card">
                    <h3>Transactions</h3>
                    <p>{totalTransactions}</p>
                </div>
            </div>

            {/* Quick Timeline Presets */}
            <div className="filter-section">
                {["All", "Daily", "Weekly", "Monthly", "Yearly"].map((time) => (
                    <button
                        key={time}
                        className={timeframe === time ? "active" : ""}
                        onClick={() => setTimeframe(time)}
                    >
                        {time}
                    </button>
                ))}
            </div>

            {/* Custom Date Ranges */}
            <div className="date-section">
                <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
                <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                {(startDate || endDate || timeframe !== "All") && (
                    <button className="clear-filters-btn" onClick={() => { setStartDate(""); setEndDate(""); setTimeframe("All"); }}>
                        Clear Filters
                    </button>
                )}
            </div>

            {/* Form Box */}
            <div className="transaction-form">
                <h2>{editId ? "Edit Transaction" : "Add Transaction"}</h2>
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
                <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
                    {categories.map((item) => (
                        <option key={item._id} value={item._id}>{item.name}</option>
                    ))}
                </select>
                <select value={type} onChange={(e) => setType(e.target.value)}>
                    <option value="Expense">Expense</option>
                    <option value="Income">Income</option>
                </select>
                <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                />
                <button onClick={handleFormSubmit}>
                    {editId ? "Update" : "Add"}
                </button>
                {editId && (
                    <button className="cancel-edit-btn" onClick={() => {
                        setEditId(null); setTitle(""); setAmount(""); setDate("");
                    }}>
                        Cancel
                    </button>
                )}
            </div>

            {/* Category Directory Badges */}
            <div className="category-section">

                <div
                    className={
                        selectedCategory === "All"
                            ? "category-card active-category"
                            : "category-card"
                    }
                    onClick={() => setSelectedCategory("All")}
                >
                    All
                </div>
                
                {categories.map((item) => (

                    <div
                        key={item._id}
                        className={
                            selectedCategory === item.name
                                ? "category-card active-category"
                                : "category-card"
                        }

                        onClick={() =>
                            setSelectedCategory(item.name)
                        }
                    >
                        {item.name}
                    </div>

                ))}

            </div>

            {/* Data Visualizers placeholders */}
            <div className="chart-box">
                <Pie data={pieData} />
            </div>

            <div className="chart-box">
                <Bar data={barData} />
            </div>

            {/* Live Search and Dynamic Filters Bar */}
            <div className="search-filter">
                <input
                    type="text"
                    placeholder="Search transaction catalog..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
                    <option value="All">All Transactions</option>
                    <option value="Income">Income Only</option>
                    <option value="Expense">Expense Only</option>
                </select>
            </div>

            {/* Recent Transactions List Table */}
            <div className="recent-transactions">
                <h2>Recent Transactions ({filteredTransactions.length})</h2>
                {filteredTransactions.length === 0 ? (
                    <p className="no-data-msg">No matching records found.</p>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Category</th>
                                <th>Type</th>
                                <th>Amount</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTransactions.map((item) => (
                                <tr key={item._id}>
                                    <td>{item.title}</td>
                                    <td>{item.category_id?.name || "Uncategorized"}</td>
                                    <td>
                                        <span className={item.type === "Income" ? "income-badge" : "expense-badge"}>
                                            {item.type}
                                        </span>
                                    </td>
                                    <td className={item.type === "Income" ? "income-amount" : "expense-amount"}>
                                        ₹{item.amount}
                                    </td>
                                    <td>
                                        {new Date(item.date).toLocaleDateString()}
                                    </td>
                                    <td>
                                        <div className="table-actions">
                                            <button className="edit-btn" onClick={() => {
                                                setEditId(item._id);
                                                setTitle(item.title);
                                                setAmount(item.amount);
                                                setDate(item.date.substring(0, 10));
                                                setType(item.type);
                                                setCategoryId(item.category_id?._id || "");
                                            }}>
                                                Edit
                                            </button>
                                            <button className="delete-btn" onClick={async () => {
                                                const response = await transactionService.deleteTransaction(item._id);
                                                if (response.success) {
                                                    setTransactions(transactions.filter(t => t._id !== item._id));
                                                }
                                            }}>
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}

export default Dashboard;