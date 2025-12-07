import { useNavigate } from "react-router-dom";
import { useMemo } from "react";

export interface NavigationLink {
  path: string;
  label: string;
  icon?: string;
}

const NAVIGATION_LINKS: Record<string, NavigationLink> = {
  INSIGHTS: { path: "/", label: "Insights", icon: "💡" },
  DELIVERABLES: { path: "/deliverables", label: "Deliverables", icon: "📝" },
  SMARTKNOWLEDGE: { path: "/smartknowledge", label: "SmartKnowledge", icon: "📓" },
  ROLE_CONFLICTS: { path: "/role-conflicts", label: "Role Conflicts", icon: "⚠️" },
  KNOWLEDGE_NUGGETS: { path: "/knowledge-nuggets", label: "Knowledge Nuggets", icon: "💎" },
  EMAIL_ASSISTANT: { path: "/email-assistant", label: "Email Assistant", icon: "📧" },
};

export function useNavigation() {
  const navigate = useNavigate();

  const navigationLinks = useMemo(() => NAVIGATION_LINKS, []);

  const goTo = (key: keyof typeof NAVIGATION_LINKS) => {
    const link = navigationLinks[key];
    if (link) {
      navigate(link.path);
    }
  };

  const goToPath = (path: string) => {
    navigate(path);
  };

  return {
    navigate,
    goTo,
    goToPath,
    links: navigationLinks,
  };
}