import { Card } from "../objects/card";
import { type ReactNode } from "react";

interface CardProps{
  cardTheme: string;
  tile: any;
  isFavorite: boolean;
  starIcon: string;

  toggleFavorite: (link: string) => void;
  children?: ReactNode;
  showMetadata?: boolean;
  showDismiss?: boolean; // ✅ NEU
  isHovered?: boolean;   // ✅ NEU
  onDismiss?: () => void; // ✅ NEU
}

export function CardBase({
  cardTheme, 

  tile, 
  isFavorite, 
  starIcon, 
  toggleFavorite, 
  children,
  showMetadata = false,
  showDismiss = false,
  isHovered = false,
  onDismiss
}: CardProps){
  const handleTileClick = (link: string) => {
  // Wenn es ein interner Link ist (startet mit /), dann navigate
  if (link.startsWith('/')) {
    window.location.href = link;
  } else {
    // Externe Links in neuem Tab öffnen
    window.open(link, '_blank');
  }
};

  return (
    <Card 
      className={`${cardTheme} hover:scale-95 hover:bg-gray-700/50 ease-in-out duration-300 font-bold text-blue-900 shadow-xl shadow-blue-200/50 cursor-pointer h-full w-full flex flex-col overflow-hidden`}
    >
      {/* Oberer Teil mit Click-Handler */}
      <div 
        onClick={() => handleTileClick(tile.link)}
        className="flex-1 relative flex items-center justify-center min-h-0"
      >
        {/* Favoriten-Button */}
        <button 
          className={`absolute top-2 right-2 text-2xl rounded-full w-6 h-8 opacity-100 flex items-center justify-center duration-200 z-10 
            ${isFavorite 
              ? 'text-yellow-400 hover:text-yellow-500'
              : 'hover:text-yellow-300'
            }
          `}
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(tile.link);
          }}
        >
          {starIcon}
        </button>

        {/* ✅ Dismiss-Button - nur bei Hover sichtbar */}
        {showDismiss && onDismiss && (
          <button 
            className={`absolute top-2 left-2 rounded-full w-8 h-8 flex items-center justify-center duration-200 z-10 bg-red-500/80 hover:bg-red-600 text-white transition-opacity ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
            onClick={(e) => {
              e.stopPropagation();
              onDismiss();
            }}
            title="Dismiss"
          >
            ✕
          </button>
        )}
        
        {children}
        
        {/* Haupt-Content */}
        <div className="flex flex-col items-center justify-center p-8">
          <span className="text-center font-bold text-2xl md:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-blue-500 break-words">
            {tile.title}
          </span>
        </div>
      </div>

      {/* Metadata-Bar nur wenn showMetadata=true */}
      {showMetadata && tile.createdBy && (
        <div 
          className="border-t border-blue-300/30 bg-blue-900/20 px-3 py-2.5 flex items-center justify-between flex-shrink-0 h-[60px]"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col text-xs text-blue-300/70 gap-0.5">
            <span className="font-medium">Created by {tile.createdBy}</span>
            <span className="text-blue-300/50">Updated {tile.createdDate}</span>
          </div>
          
          <button className="text-blue-300/50 hover:text-blue-300 text-xl leading-none p-1">
            ⋮
          </button>
        </div>
      )}
    </Card>
  )
}