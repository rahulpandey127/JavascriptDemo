import "./App.css";
import Cart from "./components/Cart";
import Contact from "./components/Contact";
import Header from "./components/Header";
import Home from "./components/Home";
import Nav from "./components/Nav";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Products from "./components/Products";
import CartContext from "./components/Context";
import Practice from "./components/Practice";
import ClassComponent from "./components/ClassComponent";
function App() {
  return (
    <div className="App">
      <Header />
      <CartContext>
        <Router>
          <Nav />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/carts" element={<Cart />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/practice" element={<Practice />} />
            <Route path="/classcomponent" element={<ClassComponent />} />
          </Routes>
        </Router>
      </CartContext>
    </div>
  );
}
//

export default App;
