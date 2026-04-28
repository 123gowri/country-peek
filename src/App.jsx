import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Header from "./components/Header.jsx";
import Home from "./pages/Home.jsx";
import CountryPage from "./pages/CountryPage.jsx";
import NotFound from "./pages/NotFound.jsx";

function App() {
  const [countries, setCountries] = useState([]);

  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              countries={countries}
              setCountries={setCountries}
            />
          }
        />
        <Route path="/country/:code" element={<CountryPage />} />
        <Route path="/favourites" element={<div>Favourites Page</div>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;