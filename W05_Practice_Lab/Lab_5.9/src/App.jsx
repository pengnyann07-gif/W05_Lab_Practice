import { useState } from 'react'
import './App.css'

function App() {
  const [list, setList] = useState([
    { id: 1 },
    { id: 2 },
    { id: 3 }
  ]);

  const removeItem = (id) => {
    const updatedList = list.filter((item) => item.id !== id);
    setList(updatedList);
  };

  return (
    <div>
      {list.map((item) => (
        <div key={item.id}>
          <p>Item {item.id}</p>
          <button onClick={() => removeItem(item.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
