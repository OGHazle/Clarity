export interface NavbarProps {
  favorites: string[];
}

export interface NavbarButtonProps {
  isExpanded: boolean;
  onClick?: () => void;
  icon: string;
  label: string;
  className?: string;
}
