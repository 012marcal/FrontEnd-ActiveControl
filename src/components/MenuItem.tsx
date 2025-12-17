import DashboardIcon from "@mui/icons-material/Dashboard";
import ComputerIcon from "@mui/icons-material/Computer";
import PersonIcon from "@mui/icons-material/Person";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import AssignmentIcon from "@mui/icons-material/Assignment";
import AssignmentAddIcon from "@mui/icons-material/AssignmentAdd";

export const MenuListItems = [
  {
    label: "Dashboard",
    icon: <DashboardIcon />,
    path: "/dashboard",
  },

  {
    label: "Cadastros",
    icon: <AssignmentAddIcon />,
    path: "/cadastros",
  },

  {
    label: "Ativos",
    icon: <ComputerIcon />,
    path: "/ativos",
  },

  {
    label: "Usuários",
    icon: <PersonIcon />,
    path: "/usuarios",
  },

  {
    label: "Solicitações",
    icon: <AssignmentTurnedInIcon />,
    path: "/solicitacoes",
  },

  {
    label: "Relatórios",
    icon: <AssignmentIcon />,
    path: "/relatorios",
  },
];
