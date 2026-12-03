import { useOutletContext } from "react-router-dom";
import AdminOverview from "../../features/admin/components/AdminOverview";

function AdminOverviewPage() {
  const { user } = useOutletContext();
  return <AdminOverview user={user} />;
}

export default AdminOverviewPage;
