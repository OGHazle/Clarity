import { useTheme } from "../../colors/schemes";
import { useLocation } from "react-router-dom";

export function TopBar() {
  const { mainTheme, titleTheme, isDarkmode, toggleTheme } = useTheme();
  const location = useLocation();

  let pageTitle: string;

  switch (location.pathname) {
    case "/":
      pageTitle = "Clarity Insights";
      break;
    case "/template":
      pageTitle = "Template";
      break;
    case "/deliverables":
      pageTitle = "Deliverables";
      break;
    case "/role-conflicts":
      pageTitle = "Role Description Conflicts";
      break;
    case "/knowledge-nuggets":
      pageTitle = "Knowledge Nuggets";
      break;
    case "/email-assistant":
      pageTitle = "Email Assistant";
      break;
    case "/smartknowledge":
      pageTitle = "Smart Knowledge";
      break;
    default:
      pageTitle = "Unbekannte Seite";
  }

  const switchClass = isDarkmode 
    ? "translate-x-7 bg-blue-200"
    : "translate-x-0 bg-blue-800";

  const backgroundClass = isDarkmode ? "bg-blue-800" : "bg-blue-400";

  return (
    <>
      <div className={`col-span-6 col-start-1 row-span-1 row-start-1  flex items-center justify-center ${mainTheme} shadow-2xl ${titleTheme}`}>
        {pageTitle}
      </div>
      
      <div className="col-span-1 col-start-5 row-start-1 flex justify-evenly items-center">
        <button
          id="DarkmodeToggle"
          onClick={toggleTheme} 
        >
          <div 
            id="darkmodeToggleBackground" 
            className={`w-9 h-4 ${backgroundClass} rounded-2xl transition-all duration-300 ease-in-out`}
          >
            <div 
              id="darkmodeToggleSwitch" 
              className={`rounded-full w-4 h-4 shadow-lg ${switchClass} transform transition-transform duration-300 ease-in-out`}
            /> 
          </div>
        </button>
        
        <div className="rounded-full bg-blue-900 h-10 w-10"> </div>
      </div>
    </>
  );
}