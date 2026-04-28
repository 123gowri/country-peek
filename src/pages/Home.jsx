import { useState } from "react";
import CountryCard from "../components/CountryCard";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";

function Home({ countries, setCountries }) {
  // 🔹 Filter + Sort state
  const [region, setRegion] = useState("All");
  const [sortBy, setSortBy] = useState("");

  // 🔹 Derived data (VERY IMPORTANT)
  const displayed = [...(countries || [])]
    .filter((c) => region === "All" || c.region === region)
    .sort((a, b) => {
      if (sortBy === "name") {
        return a.name.common.localeCompare(b.name.common);
      }
      if (sortBy === "population") {
        return b.population - a.population;
      }
      return 0;
    });

  return (
    <main className="home">

      {/* 🔍 Search */}
      <SearchBar setCountries={setCountries} />

      {/* 🌍 Filter + Sort */}
      <FilterBar
        region={region}
        onRegionChange={setRegion}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {/* 📦 Cards Section */}
      {countries.length === 0 ? (
        <p className="placeholder">
          Start searching for countries...
        </p>
      ) : (
        <div className="cards-grid">
          {displayed.map((country) => (
            <CountryCard
              key={country.cca3}
              country={country}
            />
          ))}
        </div>
      )}

    </main>
  );
}

export default Home;