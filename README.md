# Photo Gallery

A modern, responsive photo gallery web application built with React, Vite, and Tailwind CSS. This project demonstrates professional React patterns including custom hooks, performance optimization, and state management with localStorage persistence.

## Project Overview

Photo Gallery is a fully functional single-page application that fetches photos from the Picsum Photos API, displays them in a responsive grid, and allows users to search and save their favorite photos. The application showcases modern React development practices and performance optimization techniques.

## Key Features

- **API Integration**: Fetches 30 photos from the Picsum Photos API with real-time loading and error handling
- **Responsive Grid**: Displays photos in an adaptive grid (4 columns desktop, 2 columns tablet, 1 column mobile)
- **Real-Time Search**: Filter photos by author name without page reload or additional API calls
- **Favorites Management**: Toggle photos as favorites with visual feedback (star icon)
- **Persistent Storage**: Favorites automatically save to browser localStorage and restore on page refresh
- **Performance Optimized**: Uses useCallback and useMemo for efficient rendering
- **Professional UI**: Clean, modern design with gradient backgrounds and smooth transitions

## Tech Stack

### Core Technologies
- **React 19.2.4** - UI framework for building components
- **Vite 8.0.0** - Fast build tool and development server
- **Tailwind CSS 4.2.1** - Utility-first CSS framework for styling

### Dependencies
- `@tailwindcss/postcss` - PostCSS plugin for processing Tailwind CSS
- `autoprefixer` - Adds vendor prefixes to CSS rules
- `postcss` - CSS transformation tool

### Development Tools
- ESLint - Code quality and style checking
- Vite Plugin React - Fast refresh support for React development

## Project Structure

```
photo-gallery/
├── src/
│   ├── components/
│   │   ├── PhotoCard.jsx       # Individual photo card component
│   │   └── SearchFilter.jsx    # Search input component
│   ├── hooks/
│   │   └── useFetchPhotos.js   # Custom hook for API data fetching
│   ├── App.jsx                 # Main application component
│   ├── App.css                 # Global styles
│   └── index.css               # Tailwind CSS imports
├── public/                     # Static assets
├── tailwind.config.js          # Tailwind CSS configuration
├── postcss.config.js           # PostCSS configuration
├── vite.config.js              # Vite configuration
├── index.html                  # HTML entry point
└── package.json                # Project dependencies and scripts
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher recommended)
- npm or yarn package manager

### Installation

1. Clone the repository to your local machine
2. Navigate to the project directory:
   ```bash
   cd photo-gallery
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Development Server

Start the development server with hot module replacement:

```bash
npm run dev
```

The application will open in your browser at `http://localhost:5173`

### Build for Production

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Component Architecture

### App.jsx - Main Component

The root component that manages the entire application state and layout.

**Key Responsibilities:**
- Fetch photos using the `useFetchPhotos` custom hook
- Manage favorites with useReducer pattern for complex state
- Filter photos in real-time based on search query
- Render header, search filter, photo grid, and footer

**State Management:**
- `favorites` - Array of favorited photo IDs managed by useReducer
- `searchQuery` - Current search input text managed by useState
- `filteredPhotos` - Computed list of filtered photos using useMemo

**Performance Optimizations:**
- Uses `useMemo` to prevent recalculating filtered photos on every render
- Uses `useCallback` to provide stable function references to child components
- Implements localStorage persistence for favorites

### PhotoCard.jsx - Card Component

Displays individual photos with all metadata and interactive controls.

**Features:**
- Shows photo with lazy loading
- Displays author name with "By" prefix
- Shows photo index (numbered 1-30)
- Toggleable star icon (★ for favorited, ☆ for not favorited)
- Hover effects and smooth transitions

**Props:**
- `photo` - Photo object from API with id, author, download_url
- `isFavorite` - Boolean indicating if photo is favorited
- `onFavoriteToggle` - Callback function to toggle favorite status
- `index` - Zero-based index of photo in filtered list

### SearchFilter.jsx - Search Component

Handles user input for real-time photo filtering by author name.

**Features:**
- Text input with placeholder
- Real-time filtering (no debounce or page reload)
- Shows count of matching photos
- Displays "No photos found" message when search yields no results
- Conditional styling for result messages

**Props:**
- `value` - Current search query text
- `onChange` - Callback to update search query
- `resultCount` - Number of photos matching current search

### useFetchPhotos.js - Custom Hook

Encapsulates all data fetching logic and separates it from UI components.

**Functionality:**
- Fetches 30 photos from Picsum Photos API
- Manages loading, error, and photos state
- Includes error handling with try-catch
- Uses useCallback to memoize fetch function
- Automatically triggers fetch on component mount

**Returns:**
```javascript
{
  photos: Array,    // Array of photo objects from API
  loading: Boolean, // true while fetching, false when complete
  error: String     // Error message if fetch fails, null if successful
}
```

## React Patterns & Concepts

### useReducer for Favorites Management

Instead of multiple useState calls, the application uses useReducer to manage the favorites array with explicit actions:

```javascript
function favoritesReducer(state, action) {
  switch (action.type) {
    case 'LOAD_FAVORITES':
      return action.payload;  // Set favorites from localStorage
    case 'ADD':
      return [...state, action.payload];  // Add photo to favorites
    case 'REMOVE':
      return state.filter(id => id !== action.payload);  // Remove photo
    default:
      return state;
  }
}
```

**Why useReducer?** This pattern scales better for complex state logic. When a photo is favorited, the entire favorites array must be updated and persisted - useReducer makes this intention explicit and easier to maintain.

### useCallback for Event Handlers

The `handleFavorite` function is memoized with useCallback:

```javascript
const handleFavorite = useCallback((photoId) => {
  if (favorites.includes(photoId)) {
    dispatch({ type: 'REMOVE', payload: photoId });
  } else {
    dispatch({ type: 'ADD', payload: photoId });
  }
}, [favorites]);
```

**Why useCallback?** PhotoCard components receive the same function reference across renders (unless favorites changes). This prevents unnecessary re-renders of child components and improves performance in large lists.

### useMemo for Filtered Photos

The filtered photo list is computed with useMemo:

```javascript
const filteredPhotos = useMemo(() => {
  if (!searchQuery.trim()) {
    return photos;
  }
  return photos.filter(photo =>
    photo.author.toLowerCase().includes(searchQuery.toLowerCase())
  );
}, [photos, searchQuery]);
```

**Why useMemo?** The filter operation runs through all 30 photos and performs string matching. This computation only needs to run when photos or searchQuery actually changes - not on every render. This prevents expensive recalculations when other state (like favorites) updates.

### localStorage for Data Persistence

Two useEffect hooks manage localStorage:

```javascript
// Load on mount
useEffect(() => {
  const savedFavorites = localStorage.getItem('photoGalleryFavorites');
  if (savedFavorites) {
    const favorites = JSON.parse(savedFavorites);
    dispatch({ type: 'LOAD_FAVORITES', payload: favorites });
  }
}, []);

// Save on change
useEffect(() => {
  localStorage.setItem('photoGalleryFavorites', JSON.stringify(favorites));
}, [favorites]);
```

**Why localStorage?** Provides simple client-side persistence without backend requirements. Favorites survive page refreshes and browser restarts.

## API Integration

### Picsum Photos API

The application fetches from the public Picsum Photos API:

**Endpoint:** `https://picsum.photos/v2/list?page=1&limit=30`

**Response Structure:**
```json
[
  {
    "id": number,
    "author": string,
    "width": number,
    "height": number,
    "url": string,
    "download_url": string,
    "post_url": string
  }
]
```

**Error Handling:**
- Network errors are caught and displayed to users
- Failed requests show a user-friendly error message
- Loading spinner indicates when data is being fetched

## CSS & Styling

### Tailwind CSS Setup

All styling uses Tailwind CSS utility classes - no component libraries (Material-UI, Ant Design, Bootstrap) are used.

**Key Styling Approaches:**
- Responsive breakpoints for mobile-first design
- Flexbox and CSS Grid for layouts
- Gradient backgrounds for visual depth
- Hover effects and transitions for interactivity
- Color utilities for consistent theming

### Responsive Design

**Grid Layout:**
- Uses CSS Grid with `repeat(auto-fill, minmax(250px, 1fr))` for automatic column calculation
- Desktop (1000px+): 4 columns
- Tablet (500-1000px): 2 columns
- Mobile (<500px): 1 column

**Padding & Container:**
- Max-width constraint: `max-w-7xl` (1280px)
- Responsive padding: `px-4 sm:px-6 lg:px-8`

**Typography:**
- Header: Large, prominent title text
- Card text: Compact, readable information
- Footer: Subtle, secondary information

## Performance Considerations

1. **Image Lazy Loading** - `loading="lazy"` attribute on img tags reduces initial page load
2. **Memoization** - useCallback and useMemo prevent unnecessary recalculations
3. **Efficient Filtering** - Search filters already-fetched data in memory (no new API calls)
4. **Virtual DOM Optimization** - React only re-renders components with changed props
5. **CSS Optimization** - Tailwind CSS purges unused styles in production build

## Assignment Requirements Satisfaction

### 1. Project Setup
✅ React + Vite project with Tailwind CSS for all styling
✅ No other UI libraries used

### 2. API & Loading States
✅ Fetch 30 photos from Picsum Photos API
✅ Loading spinner during fetch
✅ Error message display on failure

### 3. Responsive Grid
✅ 4 columns on desktop
✅ 2 columns on tablet
✅ 1 column on mobile
✅ Author name and heart icon on each card

### 4. Search Filter
✅ Real-time author name filtering
✅ No page reload
✅ No additional API calls

### 5. Favorites with useReducer
✅ useReducer pattern for state management (not useState)
✅ localStorage persistence
✅ Favorites survive page refresh

### 6. Custom Hook
✅ useFetchPhotos hook extracts all fetch logic
✅ Returns {photos, loading, error}
✅ App component uses the hook, doesn't fetch directly

### 7. Performance Optimization
✅ useCallback on handleFavorite
✅ useMemo on filteredPhotos
✅ Ready for explanation in video

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Add image filtering by category or tags
- Implement infinite scroll for more photos
- Add photo zoom/lightbox view
- Create favorites management page
- Add sorting options
- Implement user authentication

## Troubleshooting

**Photos not loading:**
- Check internet connection
- Verify Picsum Photos API is accessible
- Check browser console for error messages

**Favorites not persisting:**
- Verify localStorage is enabled in browser
- Clear browser cache and refresh
- Check localStorage quota hasn't been exceeded

**Styling issues:**
- Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
- Verify Tailwind CSS is properly configured
- Run `npm install` to ensure all dependencies installed

## License

This project is created as part of a Frontend React Internship Pre-Screening Assignment.

## Acknowledgments

- Photo data provided by [Picsum Photos](https://picsum.photos)
- Built with [React](https://react.dev)
- Styled with [Tailwind CSS](https://tailwindcss.com)
- Developed with [Vite](https://vitejs.dev)

