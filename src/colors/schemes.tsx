
import React, { createContext, useContext } from 'react';
export const mainThemeLight: string = "from-blue-200 to-blue-250 bg-linear-to-b ";
export const mainThemeDark: string = "from-blue-800 to-blue-900 bg-linear-to-b ";
export const backgroundTHemeLight: string = "bg-radial from-blue-200 to-blue-100";
export const backgroundTHemeDark: string = "bg-radial from-blue-600 to-blue-900";
export const glassThemeLight: string = "bg-blue-200/30 backdrop-blur-sm border border-white shadow-[5px_1px_6px_0px_rgba(0,_0,_0,_0.1)]  border-0.5";
export const glassThemeDark: string = "bg-gray-900/30 backdrop-blur-sm border border-gray-900/30 ";
export const secondaryThemeLight: string = "from-blue-200 to-blue-100 bg-linear-to-b ";
export const secondaryThemeDark: string = "from-blue-700 to-blue-800 bg-linear-to-b ";
export const buttonThemeLight: string = "bg-blue-200 hover:bg-blue-400 bg-linear-to-b ";
export const buttonThemeDark: string = "bg-blue-700 hover:bg-blue-600   bg-linear-to-b ";
export const itemThemeLight: string = "from-blue-30 bg-linear-to-b to-blue-400";
export const itemThemeDark: string = "from-blue-700 bg-linear-to-b to-blue-800";
export const cardThemeLight = " bg-linear-to-b from-blue-50 to-blue-300 hover:bg-blue-100/70 focus:bg-blue-200/70 shadow-lg border-1 border-white/90"; 
export const cardThemeDark = " bg-linear-to-b from-blue-750 to-blue-900 hover:bg-blue-100/70 focus:bg-blue-200/70 shadow-lg border-1 border-white/40";
export const TitleThemeLight = "shadow-blue-700/10 text-3xl font-bold text-blue-950"
export const TitleThemeDark = "shadow-blue-200/70 text-3xl font-bold text-blue-150"


// Definiere die Struktur deines Context-Wertes
interface ThemeContextType {
  mainTheme: string;
  secondaryTheme: string;
  buttonTheme: string;
  itemTheme: string;
  glassTheme: string;
  backgroundTheme: string;
  cardTheme: string;
  titleTheme: string
  isDarkmode: boolean;

  // Hier könntest du auch eine Funktion zum Umschalten des Modus hinzufügen
  toggleTheme: () => void;
}

// Erstelle den Context mit Standardwerten (oder null)
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Hook zur einfachen Nutzung des Context in Komponenten
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme muss innerhalb eines ThemeProvider verwendet werden');
  }
  return context;
};

// Provider-Komponente zur Bereitstellung der Werte
export const ThemeProvider: React.FC<{ children: React.ReactNode, mainTheme: string, secondaryTheme: string, buttonTheme: string, itemTheme:string,glassTheme: string,backgroundTheme:string, cardTheme:string, isDarkmode:boolean, toggleTheme: any, titleTheme: string }> = ({ 
  children, 
  mainTheme, 
  secondaryTheme ,
    buttonTheme,
    glassTheme,
    backgroundTheme,
    itemTheme,
    isDarkmode,
    toggleTheme,
    cardTheme,
    titleTheme

}) => {
  const value = { mainTheme, secondaryTheme, buttonTheme, itemTheme, glassTheme, backgroundTheme,cardTheme, isDarkmode, toggleTheme, titleTheme };
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

