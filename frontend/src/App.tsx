import { BrowserRouter, Route, Routes } from "react-router-dom";
import UsersList from "./pages/UsersList";
import UserAdd from "./pages/UserAdd";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UsersList />} />
        <Route path="/users" element={<UsersList />} />
        <Route path="/users/add" element={<UserAdd />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;