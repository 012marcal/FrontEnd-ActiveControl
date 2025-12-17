import { Stats } from "./dashboard/_components/analytics";
import { TableDashboard } from "./dashboard/_components/table";
import dataApi from "../data/api/data.json";
import { columns } from "./dashboard/_components/columns";

function Dashboard() {
  return (
    <main>
      {/* <h1>Dashboard</h1>
      <p>Bem-vindo(a), {user?.name || "dev"}!</p> */}

      <Stats />

      <TableDashboard />
    </main>
  );
}

export default Dashboard;
