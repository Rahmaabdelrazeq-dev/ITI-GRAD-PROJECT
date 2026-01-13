import { Outlet } from "react-router-dom";
import { SideNav } from "../../../common/components/SideNav";
import { useDrawer } from "../../../common/hooks/useDrawer";
import { employerMenuItems } from "../../config/employerMenuConfig";
import { EmployerNavbar } from "../../components/EmployerNavbar";

const EmployerLayout = () => {
  const { state } = useDrawer();

  return (
    <div className="min-h-screen">
      <SideNav
        menuItems={employerMenuItems}
        brandColor="red-900"
        brandName="Employer"
      />
      <div
        className={`transition-all duration-300 ${
          state ? "md:ml-60" : "md:ml-11"
        }`}
      >
        <EmployerNavbar />
      </div>
      <main
        className={`p-6 transition-all duration-300 rounded-3xl bg-gray-50 min-h-[90vh] ${
          state ? "md:ml-60" : "md:ml-11"
        }`}
      >
        <Outlet />
      </main>
    </div>
  );
};

export default EmployerLayout;
