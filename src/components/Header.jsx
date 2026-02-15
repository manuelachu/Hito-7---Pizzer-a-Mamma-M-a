const Header = () => {
  return (
    <div className="header d-flex flex-column justify-content-center align-items-center text-white text-center" 
         style={{ backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop")', height: '30vh', backgroundSize: 'cover' }}>
      <h1>¡Pizzería Mamma Mia!</h1>
      <p>¡Tenemos las mejores pizzas que podrás encontrar!</p>
      <hr className="w-75" />
    </div>
  );
};

export default Header;