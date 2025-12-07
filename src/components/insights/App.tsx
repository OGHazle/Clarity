import { useState } from 'react'
import { Background } from '../../assets/objects/background';
import { TileCarousell } from './tileCarousell';
import { ThemeProvider, TitleThemeDark, TitleThemeLight} from "../../colors/schemes"
import { TopBar } from '../topbar/topBar';
import { Navbar } from '../Navbar/navbar';

import { Chatbar } from '../../assets/objects/chatbar';
import { mainThemeLight, mainThemeDark, secondaryThemeLight, secondaryThemeDark, buttonThemeDark, buttonThemeLight, itemThemeDark, itemThemeLight, glassThemeDark, glassThemeLight, backgroundTHemeLight, backgroundTHemeDark, cardThemeLight, cardThemeDark } from "../../colors/schemes";
// Import des neuen Hooks
import { useChatLogic } from '../../assets/logic/useChatLogic'; // Pfad anpassen

export function App() {
  
  // *********** CHAT-LOGIK AUSGELAGERT ***********
  const { messages, inputText, setInputText, addMessage, isLoading } = useChatLogic();

  // *********** ZUSTÄNDE, DIE IM COMPONENT BLEIBEN ***********
  const [isDarkmode, setIsDarkmode] = useState<boolean>(true); 
  const [isChatVisible, setIsChatVisible] = useState<boolean>(true); 
  
  // Favoriten-Logik bleibt hier, da sie nicht direkt zum Chat gehört
  const [favorites, setFavorites] = useState<string[]>([]); 

  // FUNKTION: Fügt einen Link hinzu oder entfernt ihn aus der Favoritenliste
  const toggleFavorite = (link: string) => {
    setFavorites(prevFavorites => {
      if (prevFavorites.includes(link)) {
        // Entfernen
        return prevFavorites.filter(favLink => favLink !== link);
      } else {
        // Hinzufügen
        return [...prevFavorites, link];
      }
    });
  };

  // Ableiten der aktuellen Theme-Strings
  const mainTheme = isDarkmode ? mainThemeDark : mainThemeLight;
  const secondaryTheme = isDarkmode ? secondaryThemeDark : secondaryThemeLight;
  const buttonTheme = isDarkmode ? buttonThemeDark : buttonThemeLight;
  const itemTheme = isDarkmode ? itemThemeDark : itemThemeLight;
  const glassTheme = isDarkmode ? glassThemeDark : glassThemeLight;
  const backgroundTheme = isDarkmode ? backgroundTHemeDark : backgroundTHemeLight;
  const cardTheme = isDarkmode? cardThemeDark :cardThemeLight
  const titleTheme = isDarkmode? TitleThemeDark: TitleThemeLight
  const toggleTheme = () => setIsDarkmode(!isDarkmode);
  
  // *********** RENDER ***********
  return (
    <ThemeProvider mainTheme={mainTheme} secondaryTheme={secondaryTheme} glassTheme={glassTheme} buttonTheme={buttonTheme} itemTheme={itemTheme} cardTheme={cardTheme} backgroundTheme={backgroundTheme} titleTheme={titleTheme} isDarkmode ={isDarkmode} toggleTheme={toggleTheme} >
      
      
      <Background>
        <TileCarousell isChatVisible={isChatVisible} favorites={favorites} toggleFavorite={toggleFavorite} cardTheme={cardTheme} />
        <TopBar />
        <Chatbar
          messages={messages} // Vom Hook
          inputText={inputText} // Vom Hook
          setInputText={setInputText} // Vom Hook
          addMessage={addMessage} // Vom Hook 
          isChatVisible={isChatVisible}
          setIsChatVisible={setIsChatVisible}
          isLoading={isLoading} 
        />
        <Navbar favorites={favorites} />
        
      </Background>
      </ThemeProvider>
  );
}