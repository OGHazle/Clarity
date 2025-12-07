// src/router/routes.ts - Route-Definitionen
import type { RouteObject } from "react-router-dom";
import { App } from "../components/insights/App";
import { Template } from "../assets/templates/PageTemplate";
import { Deliverables } from "../components/ui/deliverables/deliverables";
import { RoleConflicts } from "../components/insights/roleConflicts";
import { SmartKnowledge } from "../components/ui/smartknowledge/Smartknowledge";
import { EmailAssistant } from "../components/insights/emailAssistant";

export const APP_ROUTES: RouteObject[] = [
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/template",
    element: <Template />,
  },
  {
    path: "/deliverables",
    element: <Deliverables />,
  },
  {
    path: "/role-conflicts",
    element: <RoleConflicts />,
  },
  {
    path: "/smartknowledge",
    element: <SmartKnowledge />,
  },
  {
    path: "/email-assistant",
    element: <EmailAssistant />,
  },
];