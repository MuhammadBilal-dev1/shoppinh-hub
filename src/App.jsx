import "./App.scss";
import { BrowserRouter, Routes, Route } from "react-router-dom";
// Pages
import { HomePage, CategoryPage, CartPage } from "./pages/index.jsx";
// componenets
import Navbar from "./components/Navbar/Navbar.jsx";
import Footer from "./components/Footer/Footer.jsx";
import store from "./store/store.js";
import { Provider } from "react-redux";
import SearchPage from "./components/SearchPage/SearchPage.jsx";
import LoginPage from "./components/LoginPage/LoginPage.jsx";
import OrderHistory from "./pages/OrderHistory/OrderHistory.jsx";

function App() {
  return (
    <>
      <div className="App">
        <Provider store={store}>
          <BrowserRouter>
            <Navbar />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/category/:categoryId" element={<CategoryPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/search/:searchTerm" element={<SearchPage />} />
              <Route path="/orders" element={<OrderHistory />} />
            </Routes>
            <Footer />
          </BrowserRouter>
        </Provider>
      </div>
    </>
  );
}

export default App;
