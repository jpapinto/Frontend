import React from "react";
import { LuMapPin } from "react-icons/lu";
import { GoHomeFill } from "react-icons/go";
import { useNavigate } from "react-router-dom";
import { VerticalNavbar } from "../../components";
import type { NavItemConfig } from "../../components";

const MainLayout = ({ children }: { children?: React.ReactNode }) => {
  const navigate = useNavigate();

  const navItems: NavItemConfig[] = [
    { id: "inicio", label: "Home", icon: <GoHomeFill size={22} />, onClick: () => navigate("/"), route: "/" },
    { id: "mapa", label: "Map", icon: <LuMapPin size={22} />, onClick: () => navigate("/"), route: "/" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex flex-grow">
        <div className="sticky top-0 h-screen">
          <VerticalNavbar items={navItems} />
        </div>

        <div className="flex-grow">{children}</div>
      </div>
    </div>
  );
};

export default MainLayout;
