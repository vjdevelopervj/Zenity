import { useEffect } from 'react';
import { useSearch } from '../context/SearchContext';
import { useLocation } from 'react-router-dom';
import { animeSearchData } from './content/Anime';
import { donghuaSearchData } from './content/Donghua';

const SearchHandler = () => {
  const location = useLocation();
  const { searchAll } = useSearch();

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const query = searchParams.get('q');
    
    if (query) {
      searchAll(query, animeSearchData, donghuaSearchData);
    }
  }, [location.search, searchAll]);

  return null;
};

export default SearchHandler;