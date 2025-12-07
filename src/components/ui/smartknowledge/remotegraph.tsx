

export const RemoteGraphViewer = () => {
  // URL zum eigenständigen Service (Schritt 1)
  const SERVICE_URL = "https://althaus-media.com/frontend/";
  
  // Optional: Konfiguration, die wir an den Service übergeben wollen
  const backendApiUrl = encodeURIComponent("https://althaus-media.com/frontend/");
  
  // Wir bauen die URL dynamisch zusammen
  const iframeSrc = `${SERVICE_URL}?apiUrl=${backendApiUrl}`;
  fetch('https://althaus-media.com/frontend/')
  .then(response => console.log('Response status:', response.status))
  .catch(error => console.error('Fetch error:', error));


  return (
    
    <div className="w-full h-full flex flex-col">
      <header className="p-4 bg-slate-800 text-white">

      </header>
      
      <div className="flex-grow relative border-t border-gray-600">
        {/* Hier wird der Service geladen */}
        <iframe
          src={iframeSrc}
          title="Knowledge Graph Service"
          width="100%"
          height="100%"
          style={{ border: 'none' }}
          allowFullScreen
        />
      </div>
    </div>
  );
};

