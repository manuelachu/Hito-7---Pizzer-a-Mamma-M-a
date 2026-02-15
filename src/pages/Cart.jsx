import { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import { UserContext } from "../Context/UserContext"; 

const Cart = () => {
  const { cart, total, increaseCount, decreaseCount } = useContext(CartContext);
  const { token } = useContext(UserContext); 

  return (
    <div className="container my-4 d-flex justify-content-center">
      <div className="card shadow-sm w-100" style={{ maxWidth: "450px" }}>
        <div className="card-body p-3">
          <h5 className="fw-bold mb-3">Detalles del pedido:</h5>
          
          {cart.length === 0 ? (
            <div className="text-center my-4">
              <p className="text-muted">El carrito está vacío 🍕</p>
            </div>
          ) : (
            <div className="d-flex flex-column gap-2">
              {cart.map((item) => (
                <div key={item.id} className="d-flex align-items-center justify-content-between bg-white p-2 border-bottom">
                  <div className="d-flex align-items-center">
                    <img 
                      src={item.img} 
                      alt={item.name} 
                      className="rounded shadow-sm" 
                      style={{ width: '50px', height: '50px', objectFit: 'cover' }} 
                    />
                    <span className="ms-2 text-capitalize fw-semibold small text-truncate" style={{maxWidth: '120px'}}>
                      {item.name}
                    </span>
                  </div>
                  
                  <div className="d-flex align-items-center">
                    <span className="me-3 small fw-bold">
                      ${(item.price * item.count).toLocaleString('es-CL')}
                    </span>
                    <div className="btn-group btn-group-sm border border-secondary rounded">
                      <button className="btn btn-light py-0 px-2" onClick={() => decreaseCount(item.id)}>-</button>
                      <span className="px-2 bg-white small d-flex align-items-center">{item.count}</span>
                      <button className="btn btn-light py-0 px-2" onClick={() => increaseCount(item.id)}>+</button>
                    </div>
                  </div>
                </div>
              ))}
              
              <div className="mt-3 pt-2">
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="mb-0 fw-bold text-dark">Total:</h5>
                  <h5 className="mb-0 fw-bold text-success">${total.toLocaleString('es-CL')}</h5>
                </div>

                
                <button 
                  className="btn btn-dark w-100 mt-3 fw-bold shadow-sm"
                  disabled={!token} 
                >
                  Finalizar Compra 🛒
                </button>
                
                
                {!token && (
                  <p className="text-danger text-center small mt-2">
                    Debes iniciar sesión para completar la compra.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;