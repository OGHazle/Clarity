// chatbar.tsx (Überarbeitet)

import React, { useRef, useState } from 'react';
import { ChatMessage } from './chatMassage';
import type { Message } from '../../types/interfaces';
import { useTheme } from '../../colors/schemes';
import { CurrentPageLoader } from './pageIndicators';


  interface ChatbarProps {
    messages: Message[];
    inputText?: string;
    setInputText?: (text: string) => void;
    addMessage?: () => void; // HINWEIS: addMessage nimmt jetzt keinen Text mehr an, da es den State (inputText) selbst nutzt.
    isChatVisible: boolean;
    setIsChatVisible: (visible: boolean) => void;
    isLoading?: boolean; // Der neue Prop
  }


export function Chatbar({ messages, inputText = "", setInputText, addMessage, isChatVisible, setIsChatVisible, isLoading = false }: ChatbarProps) {
  const chatEndRef = useRef<HTMLDivElement>(null);
   const { secondaryTheme, mainTheme, buttonTheme , glassTheme} = useTheme();
  
  // 1. State, der nur den PIN-Zustand speichert
  const [isChatPinned, setIsChatPinned] = useState(isChatVisible); 
  // 2. State, der nur den aktuellen HOVER-Zustand speichert
  const [isHovering, setIsHovering] = useState(false);

  // 3. ABGELEITETER ZUSTAND: Der Chat ist sichtbar, wenn er gepinnt ODER gehovert wird.
  const isCurrentlyVisible = isChatPinned || isHovering;
  const isPreviewVisible= isCurrentlyVisible ? " transition-all transition opacity-0 translate-x-full" : "opacity-100 translate-x-0";
  
  // 4. SYNCHRONISIERUNG: Aktualisiere den externen State (in App.tsx), wenn sich die Sichtbarkeit ändert.
  React.useEffect(() => {
    setIsChatVisible(isCurrentlyVisible);
  }, [isCurrentlyVisible, setIsChatVisible]);


  // 5. FUNKTION: Pin-Button toggelt nur den Pin-State
  const togglePin = () => setIsChatPinned(!isChatPinned);
  
  // 6. ANIMATION: Basierend auf isCurrentlyVisible (Pin ODER Hover)
  const transformClass = isCurrentlyVisible ? "translate-x-[50%]" : "translate-x-[125%]";
  const transitionClass = "ease-in-out duration-500";
 
  

  React.useEffect(() => {
    // Scroll to the bottom whenever messages change
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  return (
    <div 
      id= "MainFrame" 
      // Verwende die absolute Positionierung, um das Clipping im relativen Parent (Background.tsx) zu gewährleisten.
      className={`relative h-full w-full col-start-4 col-span-2 row-start-1 row-span-full  flex justify-end items-center z-20 overflow-hidden transform ${transformClass} ${transitionClass}`}
      
      // Hover nur aktivieren, wenn der Chat NICHT gepinnt ist, um das Weggleiten zu verhindern
      onMouseEnter={() => !isChatPinned && setIsHovering(true)} 
      onMouseLeave={() => !isChatPinned && setIsHovering(false)} 
    >
      <div id="ChatPreview" className={`flex ${glassTheme} ${isPreviewVisible} rounded-3xl w-32 h-62 justify-center items-center`}>
        <div id="ClarityLogoPlaceholder" className="rounded-full border-2 border-blue-100 h-20 w-20 bg-white"></div>
      </div>

      <div id ="ChatBackdrop" className={`flex justify-center flex-wrap ${glassTheme} rounded-3xl w-8/10 h-full align-middle z-20 overflow-hidden`}>
      <button
        id="PinButton"
        className={`m-5 justify-self-start text-center items-center rounded-full aspect-square w-8 h-8 active:scale-90 ${buttonTheme} hover:bg-blue-400 hover:shadow-lg hover:shadow-blue-200/50`}
        onClick={togglePin}
        aria-label='📌'
      >{isChatPinned ? '🔒' : '🔓'} 
      </button>
    
      <CurrentPageLoader/>
        <div className={`h-[70%] w-[80%] mx-5 overflow-y-auto ${secondaryTheme} rounded-2xl p-4 `}>
          {/* DIES IST DER SCHLÜSSELTEIL: ITERATION */}
          {messages.map((msg) => (
            // Wichtig: Jeder gerenderte Listeneintrag braucht einen key!
            <ChatMessage key={msg.id} message={msg} />
          ))}
          {/* Ref-Element für das automatische Scrollen */}
          <div ref={chatEndRef} />
          
        </div>
        
        
        <form
  className={`flex items-center justify-self-center w-[90%] mb-5 rounded-3xl ${mainTheme} px-3`}
  // Wir rufen addMessage ohne Argument auf, da es den inputText aus dem State holt.
  onSubmit={(e) => { e.preventDefault(); addMessage && addMessage(); }} 
>
  {/* Screen-reader only label */}
  <label htmlFor="chat-input" className="sr-only">Nachricht eingeben</label>

  <input
    id="chat-input"
    type="text"
    value={inputText}
    // Deaktivieren, wenn geladen wird
    disabled={isLoading} 
    onChange={e => setInputText && setInputText(e.target.value)}
    placeholder={isLoading ? "Warte auf Antwort..." : "Schreib eine Nachricht..."}
    aria-label="Nachricht eingeben"
    className={`flex-1 h-10 px-4 text-sm leading-tight justify-self-center whitespace-nowrap overflow-x-auto rounded-3xl bg-white shadow-lg text-blue-950 ${isLoading ? 'opacity-70 cursor-not-allowed' : 'focus:border-2 focus:border-amber-950'}`}
  />

  <button
    type="submit"
    id="Button"
    // Deaktivieren, wenn geladen wird oder der Input leer ist
    disabled={isLoading || !inputText.trim()} 
    className={` ${buttonTheme} text-white mx- w-10 h-10 rounded-full shadow-lg transition
      ${(isLoading || !inputText.trim()) ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-600 active:scale-95'}`}
  >
    {/* Visuelle Rückmeldung basierend auf dem Ladezustand */}
    {isLoading ? (
      <span className="animate-spin inline-block">⏳</span> 
    ) : (
      '✔️'
    )}
  </button>
</form>
      </div>
    </div>
  );
}