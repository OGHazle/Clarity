import axios from 'axios';

// Definiere den Endpunkt deines Python-FastAPI-Servers
const BACKEND_API_URL = 'http://localhost:8000/chat';

// Ollama-Antwortstruktur ist jetzt die FastAPI-Antwortstruktur
interface ChatResponse {
    response: string; // Die Textantwort des Bots
}

/**
 * Sendet die Nachricht an das LangChain-Backend.
 * @param {string} promptText - Die vom Benutzer gesendete Nachricht.
 * @returns {Promise<string>} - Die Textantwort des Bots.
 */
export async function generateLangChainResponse(promptText: string): Promise<string> {
    
    const requestBody = {
        message: promptText, // Das ist das Feld, das dein FastAPI-Modell erwartet
    };

    // NEU: Konsolenausgabe der zu sendenden Daten
    console.log("Sende Anfrage an:", BACKEND_API_URL);
    console.log("Zu sendende Nutzlast:", requestBody);

    try {
        const response = await axios.post<ChatResponse>(
            BACKEND_API_URL, 
            requestBody, 
            {
                // Explizite Definition der Header, um sicherzustellen, 
                // dass das Backend die Daten als JSON interpretiert.
                headers: {
                    'Content-Type': 'application/json',
                },
            }
        );
        
        if (response.data && response.data.response) {
            return response.data.response;
        } else {
            return "Unerwartete Antwort vom Server erhalten.";
        }

    } catch (error) {
        // Axios gibt den Fehler im response-objekt zurück, wenn der Status > 399 ist.
        const errorMessage = axios.isAxiosError(error) 
            ? `Fehler beim Senden: ${error.message}. Ist das Python-Backend gestartet?`
            : "Ein unbekannter Fehler ist aufgetreten.";
            
        console.error("Fehler beim Senden der Nachricht an LangChain-Backend:", error);
        return errorMessage;
    }
}
