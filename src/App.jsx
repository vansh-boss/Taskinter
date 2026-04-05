import { useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Summary from "./components/Summary";
import useExpenses from "./hooks/useExpenses";

export default function App() {
  const { expenses, addExpense, deleteExpense } = useExpenses();
  const [filter, setFilter] = useState("All");

  const filteredExpenses =
    filter === "All"
      ? expenses
      : expenses.filter((e) => e.category === filter);

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      <ExpenseForm addExpense={addExpense} />

      {/* 🔥 Filter Buttons */}
      <div style={{ marginBottom: "10px" }}>
        <button onClick={() => setFilter("All")}>All</button>
        <button onClick={() => setFilter("Food")}>Food</button>
        <button onClick={() => setFilter("Transport")}>Transport</button>
        <button onClick={() => setFilter("Bills")}>Bills</button>
      </div>

      <Summary expenses={filteredExpenses} />
      <ExpenseList
        expenses={filteredExpenses}
        deleteExpense={deleteExpense}
      />
    </div>
  );
}