import { useParams, useNavigate } from 'react-router-dom'
import useCountry from "../hooks/useCountry";

function CountryPage() {
  const { code } = useParams()
  const navigate = useNavigate()

  const { country, loading, error } = useCountry(code)

  // 🔄 Loading
  if (loading) return <p>Loading...</p>

  // ❌ Error
  if (error) return <p>Error: {error}</p>

  // 🚫 No data
  if (!country) return null

  const {
    name,
    flags,
    population,
    region,
    subregion,
    capital,
    languages,
    currencies,
    borders
  } = country

  const languageList = languages ? Object.values(languages) : []
  const currencyList = currencies
    ? Object.values(currencies).map(c => c.name)
    : []

  return (
    <div>
      {/* 🔙 Back Button */}
      <button onClick={() => navigate(-1)}>Back</button>

      {/* 🏳 Flag */}
      <img src={flags?.svg} alt={name?.common} width="300" />

      {/* 📛 Names */}
      <h2>{name?.common}</h2>
      <p>{name?.official}</p>

      {/* 📊 Info */}
      <p>Population: {population?.toLocaleString()}</p>
      <p>Region: {region}</p>
      <p>Subregion: {subregion}</p>
      <p>Capital: {capital?.[0]}</p>

      {/* 🌐 Languages */}
      <p>Languages: {languageList.join(', ')}</p>

      {/* 💰 Currencies */}
      <p>Currencies: {currencyList.join(', ')}</p>

      {/* 🌍 Borders */}
      {borders && borders.length > 0 && (
        <div>
          <h4>Borders:</h4>
          {borders.map((b) => (
            <span key={b} style={{ marginRight: '10px' }}>
              {b}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export default CountryPage