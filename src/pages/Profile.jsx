import { useContext } from "react";
import { UserContext } from "../Context/UserContext";

const Profile = () => {
  const { logout } = useContext(UserContext);

  return (
    <div className="container mt-5 text-center">
      <div className="card p-4 shadow-sm m-auto" style={{ maxWidth: "400px" }}>
        <h2 className="mb-4">Perfil de Usuario</h2>
        <p className="mb-4">Email: <strong>machu@desafiolatam.com</strong></p>
        <button 
          onClick={logout} 
          className="btn btn-danger w-100"
        >
          Cerrar Sesión
        </button>
      </div>
    </div>
  );
};

export default Profile;