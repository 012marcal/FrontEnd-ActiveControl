import { styled, type Theme, type CSSObject } from "@mui/material/styles";
import MuiDrawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { Link } from "react-router-dom";

import logo from "../assets/logo.png";
import { MenuListItems } from "./MenuItem";
import { drawerWidth } from "./Layout";
import useMediaQuery from "@mui/material/useMediaQuery";

const openedMixin = (theme: Theme): CSSObject => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme: Theme): CSSObject => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-center",
  padding: theme.spacing(0, 1),
  marginTop: "20px",
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
}));

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  variants: [
    {
      props: ({ open }) => open,
      style: {
        ...openedMixin(theme),
        "& .MuiDrawer-paper": openedMixin(theme),
      },
    },
    {
      props: ({ open }) => !open,
      style: {
        ...closedMixin(theme),
        "& .MuiDrawer-paper": closedMixin(theme),
      },
    },
  ],
}));

export function Sidebar({ open, location }: any) {
  const md = useMediaQuery("(max-width:765px)");

  return (
    <Drawer
      variant="permanent"
      open={open}
      sx={[open && md && { width: "50px" }]}
    >
      <DrawerHeader>
        <img
          src={logo}
          alt="Logo Active Control"
          className={`${!open ? "hidden" : "block"} h-full w-full p-2`}
          // sx={[open && { display: "none" }]}
        />
      </DrawerHeader>

      {/* <Divider /> */}
      <List
        sx={{
          mt: 4,
        }}
      >
        {MenuListItems.map((text, index) => (
          <ListItem key={text.label} disablePadding sx={{ display: "block" }}>
            <ListItemButton
              component={Link}
              to={text.path}
              selected={location.pathname === text.path}
              sx={[
                {
                  minHeight: 48,
                  px: 2.5,
                  ml: open ? 2 : 0,
                  width: "12.8rem",
                  borderRadius: "8px",

                  "&.Mui-selected": {
                    backgroundColor: "black",
                    color: "white",
                    fontWeight: "bold",
                    ml: open ? 2 : 0,
                    "& .MuiListItemIcon-root": {
                      color: "white",
                    },
                  },

                  "&.Mui-selected .MuiListItemText-primary": {
                    fontWeight: "bold",
                  },

                  "&.Mui-selected:hover": {
                    backgroundColor: "black",
                    color: "white",
                    ml: open ? 2 : 0,
                    "& .MuiListItemIcon-root": {
                      color: "white",
                    },
                  },

                  "&:hover": {
                    backgroundColor: "#E8E8E8",
                    color: "black",
                    ml: open ? 2 : 0,
                    "& .MuiListItemIcon-root": {
                      color: "black",
                    },
                  },

                  "& .MuiListItemIcon-root": {
                    color: "rgba(0, 0, 0, 0.6)",
                  },
                },
                open
                  ? {
                      justifyContent: "initial",
                    }
                  : {
                      justifyContent: "center",
                    },
              ]}
            >
              <ListItemIcon
                sx={[
                  {
                    minWidth: 0,
                    justifyContent: "center",
                  },
                  open
                    ? {
                        mr: 3,
                      }
                    : {
                        mr: "auto",
                      },
                ]}
              >
                {text.icon}
              </ListItemIcon>
              <ListItemText
                primary={text.label}
                sx={[
                  open
                    ? {
                        opacity: 1,
                      }
                    : {
                        opacity: 0,
                      },
                ]}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
}
