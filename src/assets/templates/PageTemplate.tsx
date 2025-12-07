import { useState, type ReactNode } from 'react'
// import {useRef} from "react" // Nicht mehr benötigt, da in useChatLogic
import { Background } from '../objects/background';
import { ThemeProvider } from '../../colors/schemes';
import { TopBar } from '../../components/topbar/topBar';
import { Navbar } from '../../components/Navbar/navbar';
import { Chatbar } from '../objects/chatbar';
// import type { Message } from '../../types/interfaces'; // Nicht mehr direkt benötigt
import { mainThemeLight, mainThemeDark, secondaryThemeLight,TitleThemeDark, TitleThemeLight, glassThemeDark, glassThemeLight, secondaryThemeDark, cardThemeDark,cardThemeLight, buttonThemeDark, buttonThemeLight, itemThemeDark, itemThemeLight, backgroundTHemeDark, backgroundTHemeLight } from '../../colors/schemes';
// import { background } from 'storybook/internal/theming'; // Nicht benötigt

// 🚀 IMPORT DES NEUEN CHAT-LOGIK HOOKS
import { useChatLogic } from '../logic/useChatLogic'; // Pfad bitte anpassen!

// Die Initial Messages/Message Definitionen werden in useChatLogic ausgelagert
// const InitialMessage: Message = { ... };
// const INITIAL_MESSAGES: Message[] = [InitialMessage];


interface TemplateProps{
  children?: ReactNode;
}



export function Template({children}: TemplateProps) {
  
  // 1. 🚀 CHAT LOGIC: Alles aus dem Custom Hook abrufen
  const { messages, inputText, setInputText, addMessage, isLoading } = useChatLogic();

  // 2. THEME & UI STATES: Bleiben hier
  const [isDarkmode, setIsDarkmode] = useState<boolean>(true); 
  const [isChatVisible, setIsChatVisible] = useState<boolean>(true); 
  
  // 3. FAVORITEN LOGIK: Bleibt hier (nicht Chat-spezifisch)
  const [favorites,] = useState<string[]>([]); 

 

  // 4. Ableiten der aktuellen Theme-Strings
  const mainTheme = isDarkmode ? mainThemeDark : mainThemeLight;
  const secondaryTheme = isDarkmode ? secondaryThemeDark : secondaryThemeLight;
  const buttonTheme = isDarkmode ? buttonThemeDark : buttonThemeLight;
  const itemTheme = isDarkmode ? itemThemeDark : itemThemeLight;
  const glassTheme = isDarkmode ? glassThemeDark : glassThemeLight;
  const backgroundTheme = isDarkmode ? backgroundTHemeDark : backgroundTHemeLight;
  const cardTheme = isDarkmode? cardThemeDark :cardThemeLight
  const titleTheme = isDarkmode? TitleThemeDark: TitleThemeLight
  const toggleTheme = () => setIsDarkmode(!isDarkmode);


  return (
    <ThemeProvider 
      mainTheme={mainTheme}
      secondaryTheme={secondaryTheme}
      cardTheme={cardTheme}
      glassTheme={glassTheme}
      backgroundTheme={backgroundTheme}
      buttonTheme={buttonTheme}
      itemTheme={itemTheme}
      isDarkmode ={isDarkmode}
      titleTheme={titleTheme}
      toggleTheme={toggleTheme} >
      <Background>
       
      <TopBar />



        {/* 🚀 Chatbar verwendet nun die Werte aus useChatLogic */}
        <Chatbar
          messages={messages}
          inputText={inputText}
          setInputText={setInputText}
          addMessage={addMessage} 
          isChatVisible={isChatVisible}
          setIsChatVisible={setIsChatVisible}
          isLoading={isLoading} // Ladezustand übergeben
        />
        
        <Navbar favorites={favorites} /> 
        
        {children}
        
      </Background>
     </ThemeProvider>
  );
}