import './App.css';

const DeleteBtn = ({ id, onConfirm }) => {
  return (
    <button onClick={() => onConfirm(id)}>
      Delete Item {id}
    </button>
  );
};

function App() {

  const handleDelete = (id) => {
    alert("Deleting item " + id);
  };

  return (
    <div>
      <h1>ITEMS</h1>

      <DeleteBtn id={101} onConfirm={handleDelete} />
      <DeleteBtn id={102} onConfirm={handleDelete} />
      <DeleteBtn id={103} onConfirm={handleDelete} />

    </div>
  );
}

export default App;

