# 🏠 NestFinder – Real Estate Property Listing App

A capstone React project featuring property listings, filters, image galleries, and a favorites system. Built with Vite + React.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

## 📦 Deploy to Vercel

1. Push this project to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Framework: **Vite** (auto-detected)
5. Click Deploy ✅

---

## 📁 Project Structure

```
nestfinder/
├── src/
│   ├── data/
│   │   └── properties.js        ← Mock data for all 12 properties
│   ├── context/
│   │   └── FavoritesContext.jsx ← Global state with Context API
│   ├── components/
│   │   ├── Navbar.jsx           ← Navigation with active links & badge
│   │   ├── PropertyCard.jsx     ← Reusable card component
│   │   └── Footer.jsx
│   ├── pages/
│   │   ├── Home.jsx             ← Hero, stats, featured listings
│   │   ├── Listings.jsx         ← All properties with filters & sort
│   │   ├── PropertyDetail.jsx   ← Single property with image gallery
│   │   └── Favorites.jsx        ← Saved properties page
│   ├── App.jsx                  ← Router + Provider setup
│   ├── main.jsx                 ← React DOM entry point
│   └── index.css                ← Global CSS variables & reset
```

---

## 🧠 Concepts Used (Viva Guide)

### 1. Component-Based Architecture
Every piece of UI is a reusable component (Navbar, PropertyCard, Footer). Components accept **props** and render independently.

### 2. React Router v6
- `<BrowserRouter>` wraps the whole app
- `<Routes>` + `<Route>` define page paths
- `useNavigate()` for programmatic navigation
- `useParams()` to extract `:id` from the URL in PropertyDetail
- `useSearchParams()` to read URL query strings in Listings
- `<NavLink>` for active link styling

### 3. useState Hook
Used in:
- `Listings.jsx` → filter state object, sort state
- `PropertyDetail.jsx` → active image index for gallery
- `Home.jsx` → search input value

### 4. useEffect Hook
Used in `FavoritesContext.jsx` to sync favorites to `localStorage` whenever the state changes.

### 5. Context API (useContext)
`FavoritesContext` creates a global store for saved property IDs. Any component can call `useFavorites()` to:
- `isFavorite(id)` → check if saved
- `toggleFavorite(id)` → add/remove
- `favorites` → current array

### 6. localStorage Persistence
Favorites survive page refresh — initialized from `localStorage` and synced via `useEffect`.

### 7. Array Methods
- `.filter()` → applies all active filters to properties array
- `.find()` → finds a single property by ID on detail page
- `.map()` → renders list of cards, thumbnails, amenities
- `.sort()` → sorts filtered results by price or area
- `.slice()` → limits "similar properties" to 3

### 8. CSS Modules
Each component has its own `.module.css` file. Class names are scoped locally — no global conflicts.

### 9. Props Drilling vs Context
`PropertyCard` receives a `property` object as a **prop**. But favorites state lives in **Context** so it's accessible from any component without prop drilling.

### 10. Conditional Rendering
- Empty state on Favorites page
- Heart button active/inactive state
- "Property not found" fallback
- Badge on Navbar only when favorites > 0
