import './App.css'
import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import Home from "./Home";
import Tarefas from "./Tarefas";
import CadastroTarefa from "./CadastroTarefa";
import EditaTarefa from "./EditaTarefa";
import tasker from "./assets/tasker.png";

function App() {

  return (

    <BrowserRouter>

      <nav className="navbar">
        <Link to="/">
            <div className="logo-area">
            <h2 className="logo-tasker">TASKER</h2>
        </div>
        </Link>

        <ul className="nav-links">
          
          <li>
            <Link to="/" className="btn">
              Home
            </Link>
          </li>

          <li>
            <Link to="/Tarefas" className="btn">
              Tarefas
            </Link>
          </li>

        </ul>

      </nav>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/Tarefas"
          element={<Tarefas />}
        />

        <Route
          path="/cadastroTarefa"
          element={<CadastroTarefa />}
        />

        <Route
          path="/editarTarefa/:id"
          element={<EditaTarefa />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;