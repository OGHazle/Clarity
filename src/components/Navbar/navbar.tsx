
import { useTheme } from "../../colors/schemes";
import {type NavbarProps } from "./types";
import { NavbarProfile } from "./components/navbarProfile";
import { NavbarMainButtons } from "./components/navbarMainButtons";
import { NavbarFavorites } from "./components/navbarFavorites";
import { useNavbarState } from "./hooks/useNavbarState";

export function Navbar({ favorites }: NavbarProps) {
  const { secondaryTheme, glassTheme } = useTheme();
  const {
    isExpanded,
    isDropdownOpen,
    position,
    isFavoritesListOpen,
    widthClass,
    dividerClass,
    setIsHovering,
    setIsDropdownMenuOpen,
    setPosition,
    setIsFavoritesListOpen,
  } = useNavbarState();

  return (
    <div className={`grid col-start-1 col-span-1 row-start-1 row-span-6 grid-rows-6`}>
      <div
        className={`px-7 w-1/8 flex flex-col items-center align-items-center row-start-1 row-span-6 col-span-1 h-full ${widthClass} ${glassTheme} rounded-b-2xl rounded-t-2xl rounded-l-2xl shadow-2xl col-start-1 transition-all duration-300 ease-in-out`}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        {/* Profile Placeholder */}
        <div className={`rounded-full bg-blue-800 h-12 w-12 my-5 mt-10`}></div>

        {/* Profile Dropdown */}
        <NavbarProfile
          isExpanded={isExpanded}
          position={position}
          isDropdownOpen={isDropdownOpen}
          secondaryTheme={secondaryTheme}
          onPositionChange={setPosition}
          onDropdownChange={setIsDropdownMenuOpen}
        />

        {isExpanded && <div className={dividerClass} />}

        {/* Main Navigation Buttons */}
        <NavbarMainButtons isExpanded={isExpanded} />

        {isExpanded && <div className={dividerClass} />}

        {/* Favorites Button & List */}
        <NavbarFavorites
          isExpanded={isExpanded}
          isFavoritesListOpen={isFavoritesListOpen}
          favorites={favorites}
          onToggleFavorites={() =>
            isExpanded && setIsFavoritesListOpen(!isFavoritesListOpen)
          }
        />

        {!isFavoritesListOpen && <div className="mb-25"></div>}
      </div>
    </div>
  );
}