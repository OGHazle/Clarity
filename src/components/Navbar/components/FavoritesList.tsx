import { getTitleFromLink } from "../utils/tileUtils";

interface FavoritesListProps {
  favorites: string[];
  onFavoriteClick: (link: string) => void;
}

export function FavoritesList({
  favorites,
  onFavoriteClick,
}: FavoritesListProps) {
  return (
    <div className={`w-5/6 flex flex-col items-start px-4 mt-2 mb-5 space-y-2`}>
      {favorites.length > 0 ? (
        favorites.map((link, index) => (
          <button
            key={index}
            onClick={() => onFavoriteClick(link)}
            className="text-sm text-blue-300 hover:text-blue-100 truncate w-full text-left transition-colors flex items-center gap-2"
          >
            <span className="text-yellow-400">★</span>
            {getTitleFromLink(link)}
          </button>
        ))
      ) : (
        <span className="text-sm text-gray-500 italic">Noch keine Favoriten</span>
      )}
    </div>
  );
}