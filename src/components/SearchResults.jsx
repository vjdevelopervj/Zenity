import { useSearch } from '../context/SearchContext';

const SearchResults = () => {
  const { searchResults, isSearching } = useSearch();

  return (
    <div className="px-40 py-10">
      <h2 className="text-2xl font-bold mb-6">Hasil Pencarian</h2>
      
      {isSearching ? (
        <div className="flex justify-center">
          <p className="text-gray-400">Mencari...</p>
        </div>
      ) : searchResults.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {searchResults.map((item) => (
            <div key={`${item.id}-${item.title}`} className="bg-gray-800 rounded-lg overflow-hidden hover:shadow-lg hover:shadow-fuchsia-500/20 transition-all">
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold line-clamp-2">{item.title}</h3>
                <p className="text-sm text-gray-400 mt-2">
                  {item.type} • Ep {item.episode}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex justify-center">
          <p className="text-gray-400">Tidak ditemukan hasil pencarian</p>
        </div>
      )}
    </div>
  );
};

export default SearchResults;