// src/components/Navbar/components/NavbarMainButtons.tsx
import { useNavigation } from "../../../router/useNavigation";
import { NavbarButton } from "./navbarButtons";

interface NavbarMainButtonsProps {
  isExpanded: boolean;
}

export function NavbarMainButtons({ isExpanded }: NavbarMainButtonsProps) {
  const { goTo } = useNavigation();

  return (
    <>
      <NavbarButton
        isExpanded={isExpanded}
        icon="💡"
        label="Insights"
        onClick={() => goTo("INSIGHTS")}
      />
      <NavbarButton
        isExpanded={isExpanded}
        icon="📝"
        label="Deliverables"
        onClick={() => goTo("DELIVERABLES")}
      />
      <NavbarButton
        isExpanded={isExpanded}
        icon="📓"
        label="SmartKnowledge"
        onClick={() => goTo("SMARTKNOWLEDGE")}
      />
    </>
  );
}