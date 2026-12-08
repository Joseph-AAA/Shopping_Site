import {Route,Routes} from "react-router-dom";
import Home from  "./pages/Home/Home";
import Shop from  "./pages/Shop/Shop";
import Categories from  "./pages/Categories/Categories";
import About from  "./pages/About/About";
import Contact from  "./pages/Contact/Contact";
import SignIn from "./pages/SignIn/SignIn";

import SignUp from  "./pages/SignUp/SignUp";
import Cart from  "./pages/Cart/Cart";
import CheckOut from  "./pages/Checkout/Checkout";
import Thankyou from  "./pages/ThankYou/ThankYou";
import NotFound from  "./pages/NotFound/NotFound";
import Navbar from "./components/Navbar/Navbar"
import Footer from "./components/Footer/Footer"
import Hero from "./components/Hero/Hero";
import ProtectedRoute from "./components/protectedRoute/ProtectedRoute"
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";



const App = () => {
  return (
    <div className="app">
       <ScrollToTop />
       <Navbar />
   
       <main className="app-main">
          <Routes>

                  {/* Public routes */}
                  <Route path="/signin" element={<SignIn />} />
                  <Route path="/signup" element={<SignUp />} />
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  {/* Protected routes */}

                  <Route element={<ProtectedRoute />}>

                     
                      <Route path="/shop" element={<Shop />} />
                      <Route path="/categories" element={<Categories />} />
                      <Route path="/cart" element={<Cart />} />
                      <Route path="/checkout" element={<CheckOut />} />
                      <Route path="/thankyou" element={<Thankyou />} />

                  </Route>


                  {/* Not Found */}
                  <Route path="*" element={<NotFound />} />

          </Routes>
       </main>
      
       <Footer />
    </div>
  )
};

export default App;
