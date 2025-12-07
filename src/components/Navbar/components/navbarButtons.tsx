import { Button } from "../../../assets/objects/button";
    
import { type NavbarButtonProps } from "../types";

export function NavbarButton({
  isExpanded,
  onClick,
  icon,
  label,
  className = "",
}: NavbarButtonProps) {
  const buttonBaseClass = `mb-5 transition-all duration-300 flex items-center`;
  const buttonExpandedClass = "justify-start w-5/6 px-4";
  const buttonCollapsedClass = "justify-center w-12 h-12 p-0";

  return (
    <Button
      className={`${buttonBaseClass} ${
        isExpanded ? buttonExpandedClass : buttonCollapsedClass
      } ${className}`}
      onClick={onClick}
    >
      <span className="text-xl">{icon}</span>
      {isExpanded && <span className="ml-2">{label}</span>}
    </Button>
  );
}