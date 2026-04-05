import ExpenseItem from "./ExpenseItem";

export default function ExpenseList({ expenses, deleteExpense }) {
  return (
    <div>
      {expenses.map((e) => (
        <ExpenseItem key={e.id} expense={e} deleteExpense={deleteExpense} />
      ))}
    </div>
  );
}