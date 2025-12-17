import { styled } from "@mui/material/styles";
import MuiAppBar, {
  type AppBarProps as MuiAppBarProps,
} from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";

import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import Avatar from "@mui/material/Avatar";

import Tooltip from "@mui/material/Tooltip";
import MenuItem from "@mui/material/MenuItem";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/useAuth";

import logo from "../assets/logo.png";
import { drawerWidth } from "./Layout";
import { useState } from "react";

interface AppBarProps extends MuiAppBarProps {
  open?: boolean;
}

const settings = ["Sair"];

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})<AppBarProps>(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(["width", "margin"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  variants: [
    {
      props: ({ open }) => open,
      style: {
        marginLeft: drawerWidth,
        width: `calc(100% - ${drawerWidth}px)`,
        background: "white",
        transition: theme.transitions.create(["width", "margin"], {
          easing: theme.transitions.easing.sharp,
          duration: theme.transitions.duration.enteringScreen,
        }),
      },
    },
  ],
}));

export function Navbar({
  open,
  handleDrawerOpen,
  handleDrawerClose,
  theme,
}: any) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [anchorElUser, setAnchorElUser] = useState<null | HTMLElement>(null);

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleLogout = () => {
    handleCloseUserMenu();
    logout();
    navigate("/login");
  };

  return (
    <AppBar
      position="fixed"
      open={open}
      className="border-b border-slate-200/50"
      color="default"
    >
      {/* desktop */}
      <Toolbar className="flex bg-white h-20 items-center justify-between px-6 py-4">
        <div className="flex flex-row-reverse md:flex-row w-full items-center justify-between md:justify-normal gap-8 space-x-4">
          <IconButton
            // color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            edge="start"
            sx={[open && { display: "none" }]}
          >
            <MenuIcon />
          </IconButton>

          <img
            src={logo}
            alt="Logo Active Control"
            className={`${open ? "hidden" : "block"} h-12 w-52`}
            // sx={[open && { display: "none" }]}
          />

          {/* mobile */}
          <IconButton
            // color="inherit"
            aria-label="fechar drawer"
            onClick={handleDrawerClose}
            sx={{
              paddingTop: open ? 0 : 1,
              display: !open ? "none" : "block",
            }}
            // sx={[!open && { display: "none" }]}
          >
            {theme.direction === "rtl" ? (
              <ChevronRightIcon />
            ) : (
              <ChevronLeftIcon />
            )}
          </IconButton>
        </div>

        {/* <div className="md:space-x-3 hidden md:block">
          {/* {user.name ? (
            <Avatar>{user?.name[0]}</Avatar>
          ) : (
            <Avatar>
              <PersonIcon />
            </Avatar>
          )}

          <button className="bg-zinc-900 text-white" onClick={handleLogout}>
            Sair
          </button>
        </div> */}

        <Box sx={{ flexGrow: 0 }}>
          <Tooltip title="Open settings">
            <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
              <Avatar>{user?.nomeCompleto?.[0]}</Avatar>
            </IconButton>
          </Tooltip>
          <Menu
            sx={{ mt: "45px" }}
            id="menu-appbar"
            anchorEl={anchorElUser}
            anchorOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
            keepMounted
            transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
            open={Boolean(anchorElUser)}
            onClose={handleCloseUserMenu}
          >
            {settings.map((setting) => (
              <MenuItem key={setting} onClick={handleLogout}>
                <Typography sx={{ textAlign: "center" }}>{setting}</Typography>
              </MenuItem>
            ))}
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
