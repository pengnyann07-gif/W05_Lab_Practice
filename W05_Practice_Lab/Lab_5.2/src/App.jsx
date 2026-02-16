import './App.css';

const Layout = ({ children }) => {
  return (
    <div className="app-container">
      <nav>Navbar</nav>
      
      {children}

      <footer>Footer</footer>
    </div>
  );
};

function App() {
  return (
    <Layout>
      <h1>HELLO</h1>
      <p>Welcome back!</p>
      <p>My Freinds!</p>

    </Layout>
  );
}

export default App;
