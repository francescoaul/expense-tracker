import { useState } from "react"

export default function App() {
  const [isHovered, setIsHovered] = useState(false);
  const [expenses, setExpenses] = useState([])
  const [title, setTitle] = useState("")
  const [amount, setAmount] = useState("")
  const [category, setCategory] = useState("")
  const [editingId, setEditingId] = useState(null)
  const [editedTitle, setEditedTitle] = useState("")
  const [editedAmount, setEditedAmount] = useState("")
  const [editedCategory, setEditedCategory] = useState("")
  const [searchTerm, setSearchTerm] = useState("")

  function addExpense() {
    if (!title.trim() || !amount.trim() || !category.trim()) return;
    const newExpense = {
      id: Date.now(),
      title: title.trim(),
      amount: parseFloat(amount.trim()),
      category: category.trim()
    }
    setExpenses(prev => [...prev, newExpense])
    setTitle("")
    setAmount("")
    setCategory("")
  }

  function removeExpense(id) {
    setExpenses(prev => prev.filter(expense => expense.id !== id))
  }

  const total = expenses.reduce((sum, t) => sum + t.amount, 0);

  function updateExpense(id) {
    setExpenses(prev => prev.map(expense =>
      expense.id === id
      ? {
        ...expense,
        title: editedTitle, amount: parseFloat(editedAmount), category: editedCategory
      }
      : expense
    ))
    setEditingId(null)
    setEditedTitle("")
    setEditedAmount("")
    setEditedCategory("")
  }

  const filteredExpenses = expenses.filter(expense => expense.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div>
      <h1>Expense Tracker</h1>

       <div style={{
          margin: "2rem 0 1.5rem 0",
          fontWeight: "bold",
          fontSize: "1.3rem",
          color: "#22223b",
          background: "#e0e7ef66",
          borderRadius: "8px",
          padding: "0.8rem"
        }}>
          Total Expenses: 💸 ${total.toFixed(2)}
      </div>

      <input 
      type="text" 
      placeholder="enter expense"
      value={title}
      onChange={e => setTitle(e.target.value)}
      style={{ 
        padding: "0.5rem",
        marginRight: "0.5rem",
        borderRadius: "6px",
        border: "1px solid #ccc",
        fontSize: "1rem"
      }}
      />

      <input 
      type="number" 
      placeholder="enter amount"
      value={amount}
      onChange={e => setAmount(e.target.value)}
      style={{ 
        padding: "0.5rem",
        marginRight: "0.5rem",
        borderRadius: "6px",
        border: "1px solid #ccc",
        fontSize: "1rem"
      }}
      />

      <input 
      type="text" 
      placeholder="enter category"
      value={category}
      onChange={e => setCategory(e.target.value)}
       style={{ 
        padding: "0.5rem",
        marginRight: "0.5rem",
        borderRadius: "6px",
        border: "1px solid #ccc",
        fontSize: "1rem"
      }}
      />

      <button 
        onClick={addExpense} 
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{ 
          padding: "0.5rem 1rem",
          border: "none",
          backgroundColor: isHovered ? "#1e40af" : "#1d4ed8",
          color: "white",
          borderRadius: "6px",
          fontWeight: "bold",
          cursor: "pointer",
          transition: "background-color 0.2s ease"
        }}
      >
        Add Expense
      </button>

      <input 
      type="text" 
      placeholder="search"
      value={searchTerm}
      onChange={e => setSearchTerm(e.target.value)}
      style={{
        margin: "1rem 0",
        padding: "0.5rem",
        borderRadius: "6px",
        border: "1px solid #ccc",
        fontSize: "1rem",
        width: "100%",
        maxWidth: "300px",
        marginLeft: "0.5rem"
      }}
      />

     <ul style={{ marginTop: "1rem" }}>
        {filteredExpenses.map(expense => (
      <li key={expense.id} style={{
        listStyle: "none",
        backgroundColor: "#f9fafb",
        borderRadius: "8px",
        padding: "1rem",
        marginBottom: "1rem",
        boxShadow: "0 1px 4px rgba(0,0,0,0.08)"
      }}>
      {editingId === expense.id ? (
        <>
          <input
            type="text"
            value={editedTitle}
            onChange={e => setEditedTitle(e.target.value)}
            placeholder="Title"
            style={{ marginRight: "0.5rem" }}
          />
          <input
            type="number"
            value={editedAmount}
            onChange={e => setEditedAmount(e.target.value)}
            placeholder="Amount"
            style={{ marginRight: "0.5rem", width: "80px" }}
          />
          <input
            type="text"
            value={editedCategory}
            onChange={e => setEditedCategory(e.target.value)}
            placeholder="Category"
            style={{ marginRight: "0.5rem" }}
          />
          <button onClick={() => updateExpense(expense.id)} style={{ marginRight: "0.5rem" }}>
            Save
          </button>
          <button onClick={() => setEditingId(null)}>Cancel</button>
        </>
      ) : (
        <>
          <div style={{ fontWeight: "bold", marginBottom: "0.25rem" }}>📄 {expense.title}</div>
          <div>💰 Amount: ${expense.amount.toFixed(2)}</div>
          <div>🏷️ Category: {expense.category}</div>
          <button
            onClick={() => removeExpense(expense.id)}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = "#1e40af"}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = "#3b82f6"}
            style={{
              marginTop: "0.5rem",
              padding: "0.4rem 0.8rem",
              border: "none",
              backgroundColor: "#3b82f6",
              color: "white",
              borderRadius: "6px",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "background-color 0.2s ease"
            }}
          >
            🗑️ Remove
          </button>
          <button
            onClick={() => {
              setEditingId(expense.id);
              setEditedTitle(expense.title);
              setEditedAmount(expense.amount);
              setEditedCategory(expense.category);
            }}
            style={{ marginLeft: "0.5rem" }}
          >
            Edit
          </button>
        </>
      )}
    </li>
  ))}
</ul>

    </div>
  )
}


