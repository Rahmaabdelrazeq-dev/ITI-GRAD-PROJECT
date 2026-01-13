import { Outlet } from "react-router-dom";
import { SideNav } from "../../../common/components/SideNav";
import { useDrawer } from "../../../common/hooks/useDrawer";
import { adminMenuItems } from "../../config/adminMenuConfig";
import { AdminNavbar } from "../../components/AdminNavbar";

const AdminLayout = () => {
  const { state } = useDrawer();

  return (
    <div className="min-h-screen">
      <SideNav
        menuItems={adminMenuItems}
        brandColor="red-900"
        brandName="Admin Panel"
      />

      {/* Main content wrapper - adjusts for sidebar on desktop */}
      <div
        className={`transition-all duration-300 ${
          state ? "md:ml-60" : "md:ml-11"
        }`}
      >
        {/* Navbar - fixed at top of content area */}
        <AdminNavbar />

        {/* Main page content */}
        <main className="p-6 bg-gray-50 min-h-[90vh]">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
