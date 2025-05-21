import React from "react";
import { LuMapPin } from "react-icons/lu";
import { CiUnlock } from "react-icons/ci";
import { MdHistory } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { VerticalNavbar, HorizontalNavbar } from "../../components";
import type { NavItemConfig } from "../../components";
import { MdOutlineManageAccounts } from "react-icons/md";

const MainLayout = ({ children }: { children?: React.ReactNode }) => {
  const navigate = useNavigate();

  const navItems: NavItemConfig[] = [
    { id: "stations", label: "Stations", icon: <LuMapPin size={22} />, onClick: () => navigate("/service/stations-map"), route: "/service/stations" },
    { id: "unlock", label: "Unlock", icon: <CiUnlock size={22} />, onClick: () => navigate("/service/unlock"), route: "/service/unlock" },
    { id: "history", label: "History", icon: <MdHistory size={22} />, onClick: () => navigate("/service/history"), route: "/service/history" },
    { id: "account", label: "Account", icon: <MdOutlineManageAccounts size={22} />, onClick: () => navigate("/service/account"), route:"/service/account" },
  ];

  return (
    <div className="flex flex-col h-screen">
      <HorizontalNavbar />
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
