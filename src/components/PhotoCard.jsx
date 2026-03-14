export default function PhotoCard({ photo, isFavorite, onFavoriteToggle, index }) {
  const handleClick = () => {
    onFavoriteToggle(photo.id);
  };

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full">
      <div className="relative h-40 bg-gradient-to-br from-gray-200 to-gray-300 flex-shrink-0">
        <img
          src={photo.download_url}
          alt={`Photo by ${photo.author}`}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        
        <div 
          className="absolute rounded-full shadow-lg cursor-pointer hover:scale-110 transition-transform duration-200"
          onClick={handleClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && handleClick()}
          style={{
            right: '8px',
            top: '8px',
            width: '48px',
            height: '48px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: isFavorite ? '#dc2626' : '#ffffff',
            zIndex: 50,
            border: isFavorite ? 'none' : '2px solid rgba(0, 0, 0, 0.1)',
          }}>
          <span style={{ fontSize: '24px', lineHeight: 1 }}>
            {isFavorite ? '★' : '☆'}
          </span>
        </div>
      </div>

      <div className="flex-1 p-3 bg-white flex flex-col justify-between min-h-20">
        <div>
          <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 leading-snug">
            By {photo.author}
          </h3>
        </div>
        <div className="text-xs text-gray-600 font-medium pt-2 border-t border-gray-100">
          # {photo.id}
        </div>
      </div>
    </div>
  );
}
