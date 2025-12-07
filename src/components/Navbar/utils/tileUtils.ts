export function getTitleFromLink(link: string): string {
  if (link.startsWith("/")) {
    const path = link.slice(1);
    return (
      path
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ") || "Home"
    );
  }

  try {
    const url = new URL(link);
    return url.hostname.replace("www.", "");
  } catch {
    return link.split("/").pop() || link;
  }
}