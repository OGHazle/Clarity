export const ROUTE_PATHS = {
  HOME: "/",
  TEMPLATE: "/template",
  DELIVERABLES: "/deliverables",
  ROLE_CONFLICTS: "/role-conflicts",
  KNOWLEDGE_NUGGETS: "/knowledge-nuggets",
  EMAIL_ASSISTANT: "/email-assistant",
} as const;

export type RoutePath = (typeof ROUTE_PATHS)[keyof typeof ROUTE_PATHS];