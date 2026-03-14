import { useCallback, useEffect, useMemo, useReducer, useState } from 'react';
import { useFetchPhotos } from './hooks/useFetchPhotos';
import PhotoCard from './components/PhotoCard';
import SearchFilter from './components/SearchFilter';
import './App.css';

function favoritesReducer(state, action) {
  switch (action.type) {
    case 'LOAD_FAVORITES':
      return action.payload;
    case 'ADD':
      return [...state, action.payload];
    case 'REMOVE':
      return state.filter(id => id !== action.payload);
    default:
      return state;
  }
}

function App() {
  const { photos, loading, error } = useFetchPhotos(30);
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, dispatch] = useReducer(favoritesReducer, []);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const savedFavorites = localStorage.getItem('photoGalleryFavorites');
    console.log('Loading favorites from localStorage:', savedFavorites);
    if (savedFavorites) {
      try {
        const parsedFavorites = JSON.parse(savedFavorites);
        console.log('Parsed favorites:', parsedFavorites);
        dispatch({ type: 'LOAD_FAVORITES', payload: parsedFavorites });
      } catch (error) {
        console.error('Error loading favorites:', error);
      }
    }
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (isInitialized) {
      console.log('Saving favorites to localStorage:', favorites);
      localStorage.setItem('photoGalleryFavorites', JSON.stringify(favorites));
    }
  }, [favorites, isInitialized]);

  const filteredPhotos = useMemo(() => {
    if (!searchQuery.trim()) {
      return photos;
    }
    return photos.filter(photo =>
      photo.author.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [photos, searchQuery]);

  const handleFavorite = useCallback((photoId) => {
    if (favorites.includes(photoId)) {
      dispatch({ type: 'REMOVE', payload: photoId });
    } else {
      dispatch({ type: 'ADD', payload: photoId });
    }
  }, [favorites]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <header className="bg-gradient-to-r from-blue-600 to-blue-700 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-4xl font-bold text-white">Photo Gallery</h1>
          <p className="text-blue-100 mt-2">Discover and save beautiful photos</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <SearchFilter 
          value={searchQuery} 
          onChange={setSearchQuery}
          resultCount={filteredPhotos.length}
        />

        {error && (
          <div className="mb-8 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg shadow-sm">
            <p className="text-red-800 font-medium">Error loading photos</p>
            <p className="text-red-700 text-sm mt-1">{error}</p>
          </div>
        )}

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="relative w-16 h-16 mb-4">
              <div className="absolute inset-0 border-4 border-blue-200 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
            <p className="text-gray-600 font-medium text-lg">Loading photos...</p>
            <p className="text-gray-500 text-sm mt-2">Please wait while we fetch beautiful photos for you</p>
          </div>
        ) : (
          <>
            <div className="grid gap-6 w-full" style={{
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            }}>
              {filteredPhotos.map((photo, index) => (
                <PhotoCard
                  key={photo.id}
                  photo={photo}
                  index={index}
                  isFavorite={favorites.includes(photo.id)}
                  onFavoriteToggle={handleFavorite}
                />
              ))}
            </div>

            {filteredPhotos.length === 0 && !loading && (
              <div className="text-center py-16">
                <p className="text-gray-600 text-xl font-medium">No photos found</p>
                <p className="text-gray-500 text-sm mt-2">
                  Try searching with a different author name
                </p>
              </div>
            )}
          </>
        )}
      </main>

      <footer className="bg-gradient-to-r from-gray-800 to-gray-900 border-t-4 border-blue-600 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-gray-300 text-sm">
            © 2024 Photo Gallery | Data from{' '}
            <a 
              href="https://picsum.photos" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 font-semibold"
            >
              Picsum Photos
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
