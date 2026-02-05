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
  const [apiData, setApiData] = useState<ApiData | null>(null);
  const [fullApiData, setFullApiData] = useState<ApiData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const res = await axios.get<ApiData[]>("https://jsonplaceholder.typicode.com/todos");
      setFullApiData(res.data);
      setApiData(null);
    } catch (err) {
      setError("Erro ao carregar lista.");
    } finally {
      setLoading(false);
    }
  };

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    let randomNumber = Math.floor(Math.random() * 100) + 1;
    try {
      const res = await axios.get<ApiData>(`https://jsonplaceholder.typicode.com/todos/${randomNumber}`);
      setApiData(res.data);
      setFullApiData([]);
    } catch (err) {
      setError("Erro ao carregar tarefa.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) return <div className="container"><h1>Carregando...</h1></div>;

  return (
    <div className="container">
      <div className="controls">
        <button onClick={fetchData}>Load Random Todo</button>
        <button onClick={fetchAllData}>Load All Data</button>
      </div>
      {error && <p style={{ color: "red" }}>{error}</p>}

      {apiData && (
        <div className="single-todo">
          <h1>Individual: {apiData.title}</h1>
          <p>ID: {apiData.id} - Status: {apiData.completed ? "✅" : "❌"}</p>
        </div>
      )}

      <div className="todo-list">
        {fullApiData.map((item) => (
          <div key={item.id} className="todo-card">
            <h3>{item.title}</h3>
            <p>ID: {item.id} | Finalizado: {item.completed ? "Sim" : "Não"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;