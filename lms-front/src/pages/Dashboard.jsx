
import { Outlet } from "react-router-dom";

import Header from "../components/shared/Header";
import Sidebar from "../features/learner/components/Sidebar";
import DashboardLayout from "../layouts/DashboardLayout";

function Dashboard({ user, onLogout }) {
  return (
    <DashboardLayout
      sidebar={
        <Sidebar onLogout={onLogout} />
      }
      header={<Header user={user} />}
    >
      <Outlet />
    </DashboardLayout>
  );
}

export default Dashboard;
