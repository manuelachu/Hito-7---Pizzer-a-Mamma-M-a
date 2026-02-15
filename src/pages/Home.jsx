import Header from "../components/Header";
import CardPizza from "../components/CardPizza";
import { pizzas } from "../pizzas";

const Home = () => {
  return (
    <>
      <Header />
      
      <div className="container my-5">
        <div className="row justify-content-center g-4"> 
          {pizzas.map((pizza) => (
            <div key={pizza.id} className="col-12 col-md-6 col-lg-4 d-flex justify-content-center">
              
              <CardPizza pizza={pizza} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;