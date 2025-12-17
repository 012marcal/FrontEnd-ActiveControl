import * as React from "react";
import { useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import { Outlet, useLocation } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";

export const drawerWidth = 240;

export default function Layout() {
  const theme = useTheme();
  const [open, setOpen] = React.useState(true);

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  const location = useLocation();

  return (
    <Box sx={{ display: "flex" }}>
      {/* <CssBaseline /> */}
      <Navbar
        theme={theme}
        handleDrawerOpen={handleDrawerOpen}
        handleDrawerClose={handleDrawerClose}
        open={open}
      />

      <Sidebar
        open={open}
        handleDrawerOpen={handleDrawerOpen}
        handleDrawerClose={handleDrawerClose}
        location={location}
      />

      <Box
        component="main"
        sx={{ flexGrow: 1, p: 2, paddingTop: 4 }}
        className="bg-gray-50 min-h-screen h-full overflow-hidden"
      >
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
}
