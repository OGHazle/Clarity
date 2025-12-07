// useChatLogic.ts

import { useState, useRef } from 'react';
import type { Message } from '../../types/interfaces'; // Pfad anpassen
import { sendMessageToApi } from './chatAPI'; // Import der ausgelagerten API-Funktion

const InitialMessage: Message = {
  id: 1,
  text: "Hallo! Ich bin dein KI-Assistent. Wie kann ich dir heute helfen?",
  sender: 'bot',
};

const INITIAL_MESSAGES: Message[] = [InitialMessage];

/**
 * Kapselt die gesamte Chat-State- und Nachrichten-Management-Logik.
 */
export function useChatLogic() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const nextId = useRef<number>(InitialMessage.id + 1);

  // Hilfsfunktion zum Hinzufügen einer neuen Nachricht
  const appendMessage = (text: string, sender: 'user' | 'bot') => {
    const newMessage: Message = {
        id: nextId.current,
        text,
        sender,
    };
    setMessages((prev) => [...prev, newMessage]);
    nextId.current += 1;
  };

  const addMessage = async () => {
    const userMessageText = inputText.trim();
    if (!userMessageText || isLoading) return;

    // 1. Benutzer-Nachricht zur UI hinzufügen
    appendMessage(userMessageText, 'user');
    setInputText(""); // Input leeren
    setIsLoading(true);

    try {
        // 2. API aufrufen und auf die Bot-Antwort warten
        const botResponseText = await sendMessageToApi(userMessageText);

        // 3. Bot-Antwort zur UI hinzufügen
        appendMessage(botResponseText, 'bot');

    } catch (error) {
        console.error("Fehler beim Chat-API-Aufruf:", error);
        console.log(error);

        // 4. Fehler-Nachricht in den Chat einfügen
        const errorMessage = "Es gab ein Problem beim Verbinden oder Empfangen der Antwort vom Server. Bitte versuchen Sie es später erneut.";
        appendMessage(errorMessage, 'bot');

    } finally {
        setIsLoading(false);
    }
  };

  return {
    messages,
    inputText,
    setInputText,
    addMessage,
    isLoading,
  };
}