import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "./Context/UserContext";
import UserProvider from "./Context/UserContext";
import CartProvider from "./Context/CartContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Cart from "./pages/Cart";
import Pizza from "./pages/Pizza";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <UserProvider>
      <CartProvider>
        <BrowserRouter>
          <div className="d-flex flex-column min-vh-100">
            <Navbar />
            <main className="main-content flex-grow-1 bg-light">
              <AppRoutes />
            </main>
            <footer className="bg-dark text-white text-center py-3">
              <p className="mb-0">© 2026 - Pizzería Mamma Mia!MAchu - Todos los derechos reservados</p>
            </footer>
          </div>
        </BrowserRouter>
      </CartProvider>
    </UserProvider>
  );
}

const AppRoutes = () => {
  const { token } = useContext(UserContext);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cart" element={<Cart />} />
      
      <Route path="/pizza/:id" element={<Pizza />} />
      <Route 
        path="/profile" 
        element={token ? <Profile /> : <Navigate to="/login" />} 
      />
      <Route 
        path="/login" 
        element={!token ? <Login /> : <Navigate to="/" />} 
      />
      <Route 
        path="/register" 
        element={!token ? <Register /> : <Navigate to="/" />} 
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;