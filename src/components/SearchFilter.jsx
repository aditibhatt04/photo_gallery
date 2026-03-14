export default function SearchFilter({ value, onChange, resultCount }) {
  return (
    <div className="mb-10">
      <div className="relative">
        <input
          type="text"
          placeholder="Search photos by author name..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500 transition-all shadow-sm hover:border-gray-400"
        />
      </div>
      {value && (
        <div className="mt-3 p-2 bg-blue-50 border-l-4 border-blue-500 rounded">
          <p className="text-sm text-blue-700 font-medium">
            Found {resultCount} photo{resultCount !== 1 ? 's' : ''} matching "{value}"
          </p>
        </div>
      )}
      {value && resultCount === 0 && (
        <div className="mt-3 p-2 bg-orange-50 border-l-4 border-orange-500 rounded">
          <p className="text-sm text-orange-700 font-medium">
            No photos found for "{value}"
          </p>
        </div>
      )}
    </div>
  );
}
