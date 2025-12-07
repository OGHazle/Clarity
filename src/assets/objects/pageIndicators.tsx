import { useLocation } from "react-router-dom";
import type { JSX } from "react";

export function CurrentPageLoader() {
  const location = useLocation();
  let chatLocation: JSX.Element;

  switch (location.pathname) {
    case "/":
      chatLocation = (
        <div className="px-20 w-fit min-h-fit text-xs from-amber-700 to-amber-200 bg-gradient-to-r text-center pt-1 font-bold rounded-full items-center">
          Current Topic: Insights
        </div>
      );
      break;
    case "/template":
      chatLocation = (
        <div className="px-20 w-fit min-h-fit text-xs from-amber-700 to-amber-200 bg-gradient-to-r text-center pt-1 font-bold rounded-full items-center">
          Current Topic: Template
        </div>
      );
      break;
    case "/deliverables":
      chatLocation = (
        <div className="px-20 w-fit min-h-fit text-xs from-green-700 to-green-200 bg-gradient-to-r text-center pt-1 font-bold rounded-full items-center">
          Current Topic: Deliverables
        </div>
      );
      break;
    case "/role-conflicts":
      chatLocation = (
        <div className="px-20 w-fit min-h-fit text-xs from-purple-700 to-purple-200 bg-gradient-to-r text-center pt-1 font-bold rounded-full items-center">
          Current Topic: Role Conflicts
        </div>
      );
      break;
    case "/knowledge-nuggets":
      chatLocation = (
        <div className="px-20 w-fit min-h-fit text-xs from-blue-700 to-blue-200 bg-gradient-to-r text-center pt-1 font-bold rounded-full items-center">
          Current Topic: Knowledge Nuggets
        </div>
      );
      break;
    case "/email-assistant":
      chatLocation = (
        <div className="px-20 w-fit min-h-fit text-xs from-pink-700 to-pink-200 bg-gradient-to-r text-center pt-1 font-bold rounded-full items-center">
          Current Topic: Email Assistant
        </div>
      );
      break;

      case "/smartknowledge":
      chatLocation = (
        <div className="px-20 w-fit min-h-fit text-xs from-sky-700 to-sky-200 bg-gradient-to-r text-center pt-1 font-bold rounded-full items-center">
          Current Topic: Smart Knowledge
        </div>
      );
      break;
    default:
      chatLocation = (
        <div className="px-20 w-fit min-h-fit text-xs from-gray-700 to-gray-300 bg-gradient-to-r text-center pt-1 font-bold rounded-full items-center">
          Unbekannte Seite
        </div>
      );
  }

  return chatLocation;
}