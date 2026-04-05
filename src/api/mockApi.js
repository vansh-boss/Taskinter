export const fetchExpenses = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, title: "Groceries", amount: 500, category: "Food" },
        { id: 2, title: "Bus", amount: 50, category: "Transport" },
      ]);
    }, 1000);
  });
};