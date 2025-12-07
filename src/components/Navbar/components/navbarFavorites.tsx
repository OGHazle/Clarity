import { NavbarButton } from "./navbarButtons";
import { useLinkHandler } from "../utils/linkhandler";
import { FavoritesList } from "./FavoritesList";

interface NavbarFavoritesProps {
  isExpanded: boolean;
  isFavoritesListOpen: boolean;
  favorites: string[];
  onToggleFavorites: () => void;
}

export function NavbarFavorites({
  isExpanded,
  isFavoritesListOpen,
  favorites,
  onToggleFavorites,
}: NavbarFavoritesProps) {
  const { handleFavoriteClick } = useLinkHandler();
  const favoriteArrow = isFavoritesListOpen ? "▲" : "▼";

  return (
    <>
      <NavbarButton
        isExpanded={isExpanded}
        icon="⭐"
        label={`Favorites ${favoriteArrow}`}
        onClick={onToggleFavorites}
        className="mb-0"
      />

      {isExpanded && isFavoritesListOpen && (
        <FavoritesList
          favorites={favorites}
          onFavoriteClick={handleFavoriteClick}
        />
      )}
    </>
  );
}