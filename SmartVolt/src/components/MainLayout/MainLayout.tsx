import React from "react";
import { LuMapPin } from "react-icons/lu";
import { CiUnlock } from "react-icons/ci";
import { MdHistory } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { VerticalNavbar } from "../../components";
import type { NavItemConfig } from "../../components";
import { MdOutlineManageAccounts } from "react-icons/md";

const MainLayout = ({ children }: { children?: React.ReactNode }) => {
  const navigate = useNavigate();

  const navItems: NavItemConfig[] = [
    { id: "stations", label: "Stations", icon: <LuMapPin size={22} />, onClick: () => navigate("/"), route: "/" },
    { id: "unlock", label: "Unlock", icon: <CiUnlock size={22} />, onClick: () => navigate("/"), route: "/" },
    { id: "history", label: "History", icon: <MdHistory size={22} />, onClick: () => navigate("/service/history"), route: "/" },
    { id: "account", label: "Account", icon: <MdOutlineManageAccounts size={22} />, onClick: () => navigate("/"), route: "/" },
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
