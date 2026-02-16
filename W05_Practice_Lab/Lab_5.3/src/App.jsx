import './App.css';

const PostImage = ({ url }) => {
  if (!url) {
    <div className="image-wrapper"style={{ backgroundColor: "gray", width: "300px", height: "200px" }}></div>

  }

  return (
    <div className="img-wrapper">
      <img src={url} alt="Post" className="post-image" />
    </div>
  );
};

function App() {
  return (
    <div>
      <h1>Post Feed</h1>
      <PostImage url="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaalI5TgcA-AeH3KcRBhrC1NyPsOUUdAqd8g&s" />

      <PostImage url={null} />
    </div>
  );
}

export default App;
