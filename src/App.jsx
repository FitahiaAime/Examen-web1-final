import { TrashIcon } from "@heroicons/react/24/outline";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Contact from "./pages/Contact";
import Research from "./pages/Research";
import Testimonials from "./pages/Testimonials";
import Blog from "./pages/Blog";

function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (course) => {
    const exist = cart.find((item) => item.id === course.id);

    if (exist) {
      alert("This course is already in you cart!");
      return;
    }

    setCart([...cart, course]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const confirmOrder = () => {
    setCart([]);
    setCartOpen(false);
    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
    }, 4000);
  };

  return (
    <Router>
      <Navbar cartCount={cart.length} setCartOpen={setCartOpen} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses addToCart={addToCart} />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/Research" element={<Research />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/blog" element={<Blog />} />
      </Routes>

      {cartOpen && (
        <div
          onClick={() => setCartOpen(false)}
          className="fixed inset-0 bg-black/40 z-40"
        ></div>
      )}

      <div
        className={`fixed 
    top-16 sm:top-18 
    right-0 sm:right-8 md:right-40 
    w-full sm:w-96 md:w-80 lg:w-96 
    bg-white shadow-xl z-50 
    transform transition-transform duration-300 
    rounded-2xl
    ${cartOpen ? "translate-x-0" : "translate-x-full sm:translate-x-[200%]"}
  `}
      >
        <div className="p-4 sm:p-6 flex justify-between items-center border-b">
          <h2 className="text-lg sm:text-xl font-bold">Your cart</h2>

          <button
            onClick={() => setCartOpen(false)}
            className="text-gray-500 text-xl sm:text-2xl hover:scale-110 transition-transform"
          >
            ✕
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-4">
          {cart.length === 0 && (
            <p className="text-gray-500 text-center text-sm sm:text-base">
              Cart is empty
            </p>
          )}

          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center gap-2"
            >
              <span className="text-sm sm:text-base truncate flex-1">
                {item.title}
              </span>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-sm sm:text-base whitespace-nowrap">
                  {item.price.toLocaleString()} Ar
                </span>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-gray-500 hover:text-red-600 transition-colors"
                >
                  <TrashIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
            </div>
          ))}

          {cart.length > 0 && (
            <>
              <div className="flex justify-between font-bold pt-4 border-t">
                <span className="text-sm sm:text-base">Total</span>

                <span className="text-sm sm:text-base">
                  {cart
                    .reduce((sum, item) => sum + item.price, 0)
                    .toLocaleString()}{" "}
                  Ar
                </span>
              </div>

              <button
                onClick={confirmOrder}
                className="w-full bg-red-600 text-white py-2 sm:py-3 rounded text-sm sm:text-base hover:bg-red-700 transition-colors"
              >
                CONFIRM ORDER
              </button>
            </>
          )}
        </div>
      </div>

      {success && (
        <div
          className="fixed bottom-5 left-1/2 transform -translate-x-1/2 
                  bg-green-600 text-white px-6 py-4 rounded-lg shadow-lg 
                  flex items-start justify-between gap-4 z-50 
                  w-[90%] max-w-md
                  animate-[fadeInUp_0.5s_ease-out]"
        >
          <div className="text-sm leading-relaxed">
            <strong>Thank you so much for buying our course!</strong>
            <br />
            🎉 We'll be in touch shortly with all the details. Welcome aboard!
          </div>

          <button
            onClick={() => setSuccess(false)}
            className="text-white text-lg font-bold opacity-70 hover:opacity-100"
          >
            ✕
          </button>
        </div>
      )}
    </Router>
  );
}

export default App;