import React from "react";
import { FaHome } from "react-icons/fa";
import { LuMapPin } from "react-icons/lu";
import { CiUnlock } from "react-icons/ci";
import { MdHistory } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { VerticalNavbar } from "..";
import type { NavItemConfig } from "..";
import { MdOutlineManageAccounts } from "react-icons/md";

interface MainLayoutProps {
  children?: React.ReactNode;
  userType?: "EVDriver" | "StationOperator";
}

const MainLayout = ({ children, userType = "EVDriver" }: MainLayoutProps) => {
  const navigate = useNavigate();

  const navItems: NavItemConfig[] =
    userType === "EVDriver"
      ? [
          {
            id: "stations",
            label: "Stations",
            icon: <LuMapPin size={22} />,
            onClick: () => navigate("/service/stations-map"),
            route: "/service/stations",
          },
          {
            id: "unlock",
            label: "Unlock",
            icon: <CiUnlock size={22} />,
            onClick: () => navigate("/service/unlock"),
            route: "/service/unlock",
          },
          {
            id: "history",
            label: "History",
            icon: <MdHistory size={22} />,
            onClick: () => navigate("/service/history"),
            route: "/service/history",
          },
          {
            id: "account",
            label: "Account",
            icon: <MdOutlineManageAccounts size={22} />,
            onClick: () => navigate("/service/account"),
            route: "/service/account",
          },
        ]
      : [
          {
            id: "home",
            label: "Home",
            icon: <FaHome size={22} />,
            onClick: () => navigate("/operator"),
            route: "/operator",
          },
        ];

  return (
    <div className="flex flex-col h-screen">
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
