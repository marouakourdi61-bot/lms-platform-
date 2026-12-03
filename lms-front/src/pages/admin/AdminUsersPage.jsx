import { useOutletContext } from "react-router-dom";
import UserList from "../../features/admin/components/UserList";

function AdminUsersPage() {
  const { users } = useOutletContext();
  return <UserList users={users} />;
}

export default AdminUsersPage;
