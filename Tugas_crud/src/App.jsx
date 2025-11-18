import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import UserPages from "./Pages/UserPages";
import PostPages from "./pages/PostPages";

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to='/'>App Relasi User-Post</Link>
          <div className="navbar-nav">
            <Link className="nav-link" to='/users'>Data Users</Link>
            <Link className="nav-link" to='/posts'>Data Posts</Link>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={
          <div className="container py-5 text-center">
            <h1>Selamat Datang</h1>
            <p className="lead">Silakan kelola data Users dan Postingannya</p>
          </div>
        }/>

        <Route path="/users" element={<UserPages/>}/>
        <Route path="/posts" element={<PostPages/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App