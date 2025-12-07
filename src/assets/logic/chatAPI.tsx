// chatApi.ts


// Der API_ENDPOINT ist nun flexibel:
// Entweder: 'https://meinserver.com' + '/api/chat-response'
// Oder: '' + '/api/chat-response' (relativer Pfad)
const API_ENDPOINT =  "https://4954yicvcdgn.share.zrok.io";
// ***************************************************************

interface ChatRequest {
    message: string;
    type: 'Chat';
}

interface ChatResponse {
    responseText: string;
    // Hier können weitere Felder aus der API-Antwort stehen
}

/**
 * Sendet eine Benutzer-Nachricht an den Chat-API-Endpoint.
 * @param messageText Der Text der vom Benutzer gesendeten Nachricht.
 * @returns {Promise<string>} Der Text der Bot-Antwort.
 * @throws {Error} Wirft einen Fehler, wenn der Fetch fehlschlägt oder die Antwort ungültig ist.
 */
export async function sendMessageToApi(messageText: string): Promise<string> {
    const requestBody: ChatRequest = {
        message: messageText,
        type: 'Chat',
    };

    const response = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
        // Werfen eines aussagekräftigen Fehlers
        throw new Error(`API-Fehler (${response.status}): Konnte keine Bot-Antwort erhalten.`);
    }

    const data: ChatResponse = await response.json();
    
    // Prüfen, ob die erwartete Antwortstruktur vorhanden ist
    if (!data.responseText) {
        throw new Error('Ungültiges API-Antwortformat: responseText fehlt.');
    }

    return data.responseText;
}