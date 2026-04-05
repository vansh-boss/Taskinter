export default function ExpenseItem({ expense, deleteExpense }) {
  return (
    <div className="item">
      <span>
        {expense.title} - ₹{expense.amount} ({expense.category})
      </span>
      <button onClick={() => deleteExpense(expense.id)}>X</button>
    </div>
  );
}