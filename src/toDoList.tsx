import React, { useState } from 'react';

export const TodoList = () => {
  const [items, setItems] = useState([]);

  const [inputValue, setInputValue] = useState('');

  const handleAddTodo = () => {
    if (inputValue.trim() === '') return;

    setItems((prevItems) => [...prevItems, inputValue]);

    setInputValue('');
  };

  const handleReset = () => {
    setItems([]);
  };

  const handleRemoveTodo = (indexToRemove) => {
    setItems((prevItems) =>
      prevItems.filter((_, index) => index !== indexToRemove)
    );
  };

  return (
    <div>
      <h2>La mia Todo List</h2>

      <input
        type="text"
        placeholder="Aggiungi una nuova attività..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />

      <button onClick={handleAddTodo}>Aggiungi</button>
      <button onClick={handleReset}>Reset Lista</button>

      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {item}{' '}
            <button onClick={() => handleRemoveTodo(index)}>Rimuovi</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;