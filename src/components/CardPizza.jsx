import { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import { Link } from "react-router-dom"; 

const CardPizza = ({ pizza }) => {
  const { addToCart } = useContext(CartContext);

  
  const { id, name, price, ingredients, img } = pizza;

  return (
    <div className="card h-100 shadow-sm" style={{ width: "18rem" }}>
      <img src={img} className="card-img-top" alt={name} />
      <div className="card-body">
        <h5 className="card-title fw-light mb-3 text-capitalize text-center">
          Pizza {name}
        </h5>
        <hr />
        <p className="card-text text-center fw-light">Ingredientes:</p>
        <ul className="text-center list-unstyled">
          {ingredients.map((ingredient, index) => (
            <li key={index} className="fw-light small">
              🍕 {ingredient}
            </li>
          ))}
        </ul>
        <hr />
        <h4 className="text-center fw-bold">
          Precio: ${price.toLocaleString("es-CL")}
        </h4>
        <div className="d-flex justify-content-around mt-3">
          
          
          <Link 
            to={`/pizza/${id}`} 
            className="btn btn-outline-dark border-secondary"
          >
            Ver más 👀
          </Link>
          
          <button 
            className="btn btn-dark" 
            onClick={() => addToCart(pizza)}
          >
            Añadir 🛒
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardPizza;