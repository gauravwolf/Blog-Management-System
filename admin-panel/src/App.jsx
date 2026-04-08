import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CreateBlog from "./pages/CreateBlog";
import EditBlog from "./pages/EditBlog";
import Users from "./pages/Users";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create-blog"  element={<CreateBlog />}/>
        <Route path="/edit-blog/:id"  element={<EditBlog />}/>
        <Route path="/users"  element={<Users />}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;