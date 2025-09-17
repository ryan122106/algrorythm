
import React, { useState, useMemo } from 'react';

const App = () => {
  // Split state
  const [userName, setUserName] = useState("John");
  const [userAge, setUserAge] = useState(30);
  const [items, setItems] = useState([1, 2, 3, 4, 5]);
  const [total, setTotal] = useState(15);
  const [theme, setTheme] = useState("dark");
  const [language, setLanguage] = useState("en");

  const addItem = () => {
    const newItem = items.length + 1;
    setItems([...items, newItem]);
    setTotal(total + newItem);
  };

  // UseMemo: only re-calc when items/total change
  const itemCount = items.length;
  const average = useMemo(() => total / itemCount, [total, itemCount]);

  return (
    <div>
      <h1>Complex State Management</h1>
      <p>User: {userName}</p>
      <input 
        onChange={(e) => setUserName(e.target.value)}
        placeholder="Change name"
      />
      {/* numbers */}
      <p>Items: {items.join(', ')}</p>
      {/* total + */}
      <p>Total: {total}</p>
      {/* how many numbers there , average = total / itemcount*/}
      <p>Count: {itemCount}, Average: {average.toFixed(2)}</p>
      <button onClick={addItem}>Add Item</button>
    </div>
  );
};

export default App;
