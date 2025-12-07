export function useLinkHandler() {
  const handleFavoriteClick = (link: string) => {
    if (link.startsWith("/")) {
      window.location.pathname = link;
    } else {
      window.open(link, "_blank");
    }
  };

  return { handleFavoriteClick };
}
