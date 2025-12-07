import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "../../assets/objects/carousel.tsx";
import { useTheme } from "../../colors/schemes.tsx";
import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { CardBase } from "../../assets/templates/cardBase.tsx";

// Interface für die Kacheldaten
interface TileData {
  id: number;
  title: string;
  link: string;
}

// Beispiel-Daten - ✅ Jetzt als State
const INITIAL_TILE_DATA: TileData[] = [
 
  { id: 2, title: "Role Conflicts", link: "/role-conflicts" },
  { id: 3, title: "Knowledge Nuggets", link: "/knowledge-nuggets" },
  { id: 4, title: "Email Assistant", link: "/email-assistant" },
  
];

interface TileCarousellProps {
  isChatVisible?: boolean;
  favorites: string[];
  toggleFavorite: (link: string) => void;
  cardTheme: string;
}

export function TileCarousell({ isChatVisible, favorites, toggleFavorite }: TileCarousellProps) {
  const shiftClass = isChatVisible ? "translate-x-[10%]" : "translate-x-[20%]";
  const transitionClass = "ease-in-out duration-500";
  
  // ✅ State für die Tiles
  const [tiles, setTiles] = useState<TileData[]>(INITIAL_TILE_DATA);
  
  const [emblaRef, emblaApi] = useEmblaCarousel({
    containScroll: "keepSnaps",
    align: "start",
    slidesToScroll: 1,
    watchFocus: true,
    loop: true,
  });

  const { cardTheme} = useTheme();

  // State für Clone-Indizes
  const [cloneIndices, setCloneIndices] = useState<number[]>([]);

  useEffect(() => {
    if (!emblaApi) return;

    const clones = emblaApi.slideNodes().reduce((acc: number[], node, index) => {
      if (node.classList.contains("is-clone")) acc.push(index);
      return acc;
    }, []);

    setCloneIndices(clones);
  }, [emblaApi]);

  // State für Hover
  const [hoveredTileId, setHoveredTileId] = useState<number | null>(null);

  // ✅ Dismiss-Funktion
  const handleDismiss = (tileId: number) => {
    setTiles(prevTiles => prevTiles.filter(tile => tile.id !== tileId));
  };

  return (
    <>
      <style>
        {`
          .text-gradient-custom {
            background: linear-gradient(to right, #0a1d37, #050d18);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            color: transparent;
          }
        `}
      </style>

      <Carousel
        ref={emblaRef}
        className={`w-full h-full self-center justify-self-center align-items-center col-start-2 col-span-3 row-start-3 row-span-3 overflow-hidden transform ${shiftClass} ${transitionClass}`}
      >
        <CarouselContent className="gap-x-5">
          {tiles.map((tile, i) => {
            if (cloneIndices.includes(i)) return null;
            const isFavorite = favorites.includes(tile.link);
            const starIcon = isFavorite ? "★" : "☆";
            const isHovered = hoveredTileId === tile.id; // ✅ Wichtig!

            return (
              <CarouselItem
                key={tile.id}
                className="overflow-hidden flex-[0_0_calc(33.333%-13.33px)]"
                onMouseEnter={() => setHoveredTileId(tile.id)}
                onMouseLeave={() => setHoveredTileId(null)}
              >
                <div className="h-full relative">
                  <CardBase
                    cardTheme={cardTheme}
                    tile={tile}
                    isFavorite={isFavorite}
                    starIcon={starIcon}
                    toggleFavorite={toggleFavorite}
              
                    showDismiss={true}           // ✅ Dismiss aktivieren
                    isHovered={isHovered}        // ✅ Hover-Status übergeben
                    onDismiss={() => handleDismiss(tile.id)} // ✅ Dismiss-Handler
                  />
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>
      </Carousel>
    </>
  );
}