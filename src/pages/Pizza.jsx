import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const Pizza = () => {
  const { id } = useParams();
  const [pizza, setPizza] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/pizzas/${id}`)
      .then((res) => res.json())
      .then((data) => setPizza(data))
      .catch((error) => console.error("Error:", error));
  }, [id]);

  if (!pizza) return <div className="text-center mt-5">Cargando...</div>;

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div className="card mb-3 shadow-lg" style={{ maxWidth: "800px" }}>
        <div className="row g-0">
          <div className="col-md-6">
            <img 
              src={pizza.img} 
              className="img-fluid rounded-start h-100" 
              alt={pizza.name} 
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div className="col-md-6">
            <div className="card-body p-4 d-flex flex-column h-100">
              <h2 className="card-title text-capitalize fw-bold border-bottom pb-2">
                Pizza {pizza.name}
              </h2>
              <p className="card-text text-muted mt-3">
                {pizza.desc}
              </p>
              
              <div className="mt-2">
                <h6 className="fw-bold">🍕 Ingredientes:</h6>
                <ul className="list-unstyled ms-3">
                  {pizza.ingredients?.map((ingredient, index) => (
                    <li key={index} className="text-capitalize small">
                      • {ingredient}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto border-top pt-3">
                <h3 className="fw-bold text-dark text-center mb-3">
                  Total: <span className="text-success">${pizza.price?.toLocaleString("es-CL")}</span>
                </h3>
                
                <div className="d-flex gap-2">
                  <Link to="/" className="btn btn-outline-dark flex-grow-1">
                    Volver 🏠
                  </Link>
                  
                  <button className="btn btn-dark flex-grow-1">
                    Añadir 🛒
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pizza;