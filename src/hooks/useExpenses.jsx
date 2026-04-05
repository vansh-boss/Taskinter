import { useState, useEffect, useCallback } from "react";
import { fetchExpenses } from "../api/mockApi";

export default function useExpenses() {
  const [expenses, setExpenses] = useState([]);

  // 🔥 Load from localStorage ya mock API
  useEffect(() => {
    const saved = localStorage.getItem("expenses");

    if (saved) {
      setExpenses(JSON.parse(saved));
    } else {
      fetchExpenses().then((data) => {
        setExpenses(data);
        localStorage.setItem("expenses", JSON.stringify(data));
      });
    }
  }, []);

  // 🔥 Save to localStorage whenever change
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = useCallback((expense) => {
    setExpenses((prev) => [...prev, expense]);
  }, []);

  const deleteExpense = useCallback((id) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }, []);

  return { expenses, addExpense, deleteExpense };
}