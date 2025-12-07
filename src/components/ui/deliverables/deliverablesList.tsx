import { useState } from "react";

// Interface für ein Deliverable
export interface DeliverableItem {
  id: number;
  title: string;
  link: string;
  createdBy: string;      // ✅ NEU
  createdDate: string;    // ✅ NEU
}

// Hier kannst du neue Deliverables hinzufügen
const INITIAL_DELIVERABLES: DeliverableItem[] = [
  { 
    id: 1, 
    title: "Project Status", 
    link: "http://localhost:5173/",
    createdBy: "Mary",
    createdDate: "12-3-2025"
  },
  { 
    id: 2, 
    title: "Latest Reports", 
    link: "https://reports.example.com/latest",
    createdBy: "John",
    createdDate: "10-3-2025"
  },
  { 
    id: 3, 
    title: "Team Wiki", 
    link: "https://wiki.example.com/team",
    createdBy: "Sarah",
    createdDate: "08-3-2025"
  },
  { 
    id: 4, 
    title: "Budget Plan", 
    link: "https://finance.example.com/budget",
    createdBy: "Mike",
    createdDate: "05-3-2025"
  },
  { 
    id: 5, 
    title: "Design Review", 
    link: "https://design.example.com/review",
    createdBy: "Lisa",
    createdDate: "01-3-2025"
  },
];

export function useDeliverableItems() {
  const [deliverableItems, setDeliverableItems] = useState<DeliverableItem[]>(INITIAL_DELIVERABLES);
  const [favorites, setFavorites] = useState<string[]>([]);

  const toggleFavorite = (link: string) => {
    setFavorites(prev => 
      prev.includes(link) 
        ? prev.filter(fav => fav !== link)
        : [...prev, link]
    );
  };

  const addDeliverable = (item: Omit<DeliverableItem, 'id'>) => {
    const newId = Math.max(...deliverableItems.map(d => d.id), 0) + 1;
    setDeliverableItems(prev => [...prev, { ...item, id: newId }]);
  };

  const removeDeliverable = (id: number) => {
    setDeliverableItems(prev => prev.filter(item => item.id !== id));
  };

  return {
    deliverableItems,
    favorites,
    toggleFavorite,
    addDeliverable,
    removeDeliverable
  };
}