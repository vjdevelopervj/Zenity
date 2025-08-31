import { createContext, useContext, useState } from 'react';

const SearchContext = createContext();

export const SearchProvider = ({ children }) => {
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const searchAll = (query, animeData, donghuaData) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    
    const lowerCaseQuery = query.toLowerCase();
    
    const animeResults = animeData.filter(item => 
      item.title.toLowerCase().includes(lowerCaseQuery)
    );
    
    const donghuaResults = donghuaData.filter(item =>
      item.title.toLowerCase().includes(lowerCaseQuery)
    );

    setSearchResults([...animeResults, ...donghuaResults]);
    setIsSearching(false);
  };

  return (
    <SearchContext.Provider value={{ searchResults, isSearching, searchAll }}>
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = () => useContext(SearchContext);