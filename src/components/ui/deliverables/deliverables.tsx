import { Template } from "../../../assets/templates/PageTemplate";
import { useDeliverableItems } from "./deliverablesList";
import { CardBase } from "../../../assets/templates/cardBase";
import { useTheme } from "../../../colors/schemes";

// ✅ Interne Komponente - wird INNERHALB von Template gerendert
function DeliverablesContent() {
  const { deliverableItems, favorites, toggleFavorite } = useDeliverableItems();
  const { cardTheme, } = useTheme();

  return (
    <>
      <style>
        {`
          /* Custom Scrollbar Styling */
          .custom-scrollbar::-webkit-scrollbar {
            width: 8px;
          }
          
          .custom-scrollbar::-webkit-scrollbar-track {
            background: rgba(59, 130, 246, 0.1);
            border-radius: 10px;
          }
          
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: linear-gradient(to bottom, rgba(59, 130, 246, 0.5), rgba(37, 99, 235, 0.7));
            border-radius: 10px;
            transition: background 0.3s ease;
          }
          
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: linear-gradient(to bottom, rgba(59, 130, 246, 0.7), rgba(37, 99, 235, 0.9));
          }
        `}
      </style>
      
      <div 
        id="Wrapper" 
        className="col-start-2 col-span-3 row-span-4 row-start-2 grid grid-cols-3 gap-5 p-4 auto-rows-fr overflow-y-auto custom-scrollbar"
      >
        {deliverableItems.map((item) => {
          const isFavorite = favorites.includes(item.link);
          const starIcon = isFavorite ? "★" : "☆";

          return (
            <div key={item.id} className="w-full aspect-square">
              <CardBase
                cardTheme={cardTheme}
                tile={item}
                isFavorite={isFavorite}
                starIcon={starIcon}
                toggleFavorite={toggleFavorite}
                
                showMetadata={true}
              />
            </div>
          );
        })}
      </div>
    </>
  );
}

// ✅ Exportierte Komponente - wrapped Template
export function Deliverables() {
  return (
    <Template>
      <DeliverablesContent />
    </Template>
  );
}