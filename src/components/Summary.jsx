import React, { useMemo } from "react";

export default function Summary({ expenses }) {

  const total = useMemo(() => {
    return expenses.reduce((acc, e) => acc + e.amount, 0);
  }, [expenses]);

  return <h2>Total: ₹{total}</h2>;
}