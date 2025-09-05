import React, { useState } from 'react'
import { searchCities } from '../services/weatherService'
import './CitySearch.css'

interface CitySearchProps {
  onSearch: (city: string) => void
}

const CitySearch: React.FC<CitySearchProps> = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)

  const handleInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchTerm(value)

    if (value.length > 1) {
      try {
        const response = await searchCities(value)
        setSuggestions(response)
        setShowSuggestions(true)
      } catch (error) {
        console.error('City search error:', error)
        setSuggestions([])
      }
    } else {
      setSuggestions([])
      setShowSuggestions(false)
    }
  }

  const handleSearch = () => {
    if (searchTerm.trim()) {
      onSearch(searchTerm.trim())
      setShowSuggestions(false)
    }
  }

  const handleSuggestionClick = (city: string) => {
    setSearchTerm(city)
    onSearch(city)
    setShowSuggestions(false)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <div className="city-search">
      <div className="search-container">
        <input
          type="text"
          value={searchTerm}
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
          placeholder="输入城市名称..."
          className="search-input"
        />
        <button onClick={handleSearch} className="search-button">
          搜索
        </button>
      </div>
      
      {showSuggestions && suggestions.length > 0 && (
        <div className="suggestions">
          {suggestions.map((city, index) => (
            <div
              key={index}
              className="suggestion-item"
              onClick={() => handleSuggestionClick(city)}
            >
              {city}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default CitySearch