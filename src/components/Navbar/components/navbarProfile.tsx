import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../../assets/objects/dropdown-menu";;
import { Button } from "../../../assets/objects/button";



interface NavbarProfileProps {
  isExpanded: boolean;
  position: string;
  isDropdownOpen: boolean;
  secondaryTheme: string;
  onPositionChange: (value: string) => void;
  onDropdownChange: (open: boolean) => void;
}

export function NavbarProfile({
  isExpanded,
  position,
  secondaryTheme,
  onPositionChange,
  onDropdownChange,
}: NavbarProfileProps) {
  const buttonExpandedClass = "justify-start w-5/6 px-4";
  const buttonCollapsedClass = "justify-center w-12 h-12 p-0";

  return (
    <DropdownMenu onOpenChange={onDropdownChange}>
      <DropdownMenuTrigger asChild>
        <Button
          className={`transition-all duration-300 ${
            isExpanded ? buttonExpandedClass : buttonCollapsedClass
          }`}
        >
          {isExpanded ? (
            <span>{position} ▼</span>
          ) : (
            <span className="text-xl">👤</span>
          )}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        className={`w-56 ${secondaryTheme}`}
        side="bottom"
        align="start"
      >
        <DropdownMenuLabel>Select a Profile</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={position} onValueChange={onPositionChange}>
          <DropdownMenuRadioItem
            value="Project 1"
            className="hover:bg-blue-50 hover:text-blue-950"
          >
            Project 1
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem
            value="Project 2"
            className="hover:bg-blue-50 hover:text-blue-950"
          >
            Project 2
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem
            value="Project 3"
            className="hover:bg-blue-50 hover:text-blue-950"
          >
            Project 3
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}