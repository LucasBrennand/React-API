import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

type ApiData = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

function App() {
  const [fullApiData, setFullApiData] = useState<ApiData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>("");

  const [favorites, setFavorites] = useState<ApiData[]>(() => {
    const saved = localStorage.getItem("my-favorites");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("my-favorites", JSON.stringify(favorites));
  }, [favorites]);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const res = await axios.get<ApiData[]>("https://jsonplaceholder.typicode.com/todos");
      setFullApiData(res.data);
    } catch (err) {
      console.error("Erro ao carregar lista.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  const toggleFavorite = (todo: ApiData) => {
    const isFavorite = favorites.some((fav) => fav.id === todo.id);
    if (isFavorite) {
      setFavorites(favorites.filter((fav) => fav.id !== todo.id));
    } else {
      setFavorites([...favorites, todo]);
    }
  };

  const filteredData = fullApiData.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <h1>Carregando...</h1>;

  return (
    <div className="container">
      <div className="favorites-section">
        <h2>Meus Favoritos ({favorites.length})</h2>
        {favorites.length === 0 ? (
          <p>Nenhum favorito salvo.</p>
        ) : (
          <div className="favorites-grid">
            {favorites.map((fav) => (
              <div key={fav.id} className="fav-badge">
                <span>{fav.title.slice(0, 20)}...</span>
                <button onClick={() => toggleFavorite(fav)}>❌</button>
              </div>
            ))}
          </div>
        )}
      </div>

      <hr />

      <div className="search-box">
        <input
          type="text"
          placeholder="Buscar tarefas..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="todo-list">
        {filteredData.slice(0, 15).map((item) => {
          const isFav = favorites.some((f) => f.id === item.id);
          return (
            <div key={item.id} className="todo-card">
              <h3>{item.title}</h3>
              <button 
                className={isFav ? "btn-fav active" : "btn-fav"}
                onClick={() => toggleFavorite(item)}
              >
                {isFav ? "Remover dos Favoritos" : "⭐ Favoritar"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;