import React from "react";

export function useNavbarState() {
  const [isHovering, setIsHovering] = React.useState(false);
  const [isDropdownOpen, setIsDropdownMenuOpen] = React.useState(false);
  const [isAlwaysExpanded, setIsAlwaysExpanded] = React.useState(false);
  const [isFavoritesListOpen, setIsFavoritesListOpen] = React.useState(false);
  const [position, setPosition] = React.useState("Select Profile");

  const isExpanded = isAlwaysExpanded || isHovering || isDropdownOpen;
  const widthClass = isExpanded ? "w-64" : "w-32";
  const dividerClass = `w-6/8 h-0.5 justify-self-center bg-gray-500/30 my-5 px-5 shadow-2xl shadow-black`;

  return {
    isExpanded,
    isHovering,
    isDropdownOpen,
    position,
    isFavoritesListOpen,
    widthClass,
    dividerClass,
    setIsHovering,
    setIsDropdownMenuOpen,
    setPosition,
    setIsFavoritesListOpen,
    setIsAlwaysExpanded,
  };
}