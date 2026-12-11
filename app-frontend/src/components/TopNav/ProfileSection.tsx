"use client";

import { Avatar, Button, Menu, MenuItem } from "@mui/material";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import ListItemIcon from "@mui/material/ListItemIcon";
import Tooltip from "@mui/material/Tooltip";
import { MouseEvent, useState } from "react";
import { FiLogOut } from "react-icons/fi";
import { IoNotificationsOutline, IoSettingsOutline } from "react-icons/io5";

import { stringToColor } from "@/lib/avatarString";
import { getUser } from "@/slices/features/auth/authSlice";
import { signOut } from "next-auth/react";
import { useSelector } from "react-redux";

const ProfileSection = () => {
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const user = useSelector(getUser);
  const open = Boolean(anchorEl);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleClose();
    signOut();
  };

  return (
    user?.name && (
      <>
        <IoNotificationsOutline size={24} />
        <IoSettingsOutline size={24} />
        <Box
          sx={{ display: "flex", alignItems: "center", textAlign: "center" }}
        >
          <Tooltip title="Account settings">
            <Button
              className="flex items-center gap-2 hover:bg-surface-secondary py-1 px-2"
              onClick={handleClick}
              size="small"
              sx={{ borderRadius: "50px" }}
              aria-controls={open ? "account-menu" : undefined}
              aria-haspopup="true"
              aria-expanded={open}
            >
              <Avatar
                sx={{
                  background: stringToColor(user?.name || "John Doe"),
                }}
              >
                {user?.name?.[0]?.toUpperCase()}
              </Avatar>
              <div className="capitalize">
                <p className="font-semibold text-sm ">{user?.name}</p>
                <p className="text-sm font-medium text-online ">Online</p>
              </div>
            </Button>
          </Tooltip>
        </Box>
        <Menu
          anchorEl={anchorEl}
          id="account-menu"
          open={open}
          onClose={handleClose}
          onClick={handleClose}
          slotProps={{
            paper: {
              elevation: 0,
              sx: {
                overflow: "visible",
                filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
                mt: 1.5,
                "& .MuiAvatar-root": {
                  width: 32,
                  height: 32,
                  ml: -0.5,
                  mr: 1,
                },
                "&::before": {
                  content: '""',
                  display: "block",
                  position: "absolute",
                  top: 0,
                  right: 14,
                  width: 10,
                  height: 10,
                  bgcolor: "background.paper",
                  transform: "translateY(-50%) rotate(45deg)",
                  zIndex: 0,
                },
              },
            },
          }}
          transformOrigin={{ horizontal: "right", vertical: "top" }}
          anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        >
          <MenuItem onClick={handleClose}>
            <Avatar /> Profile
          </MenuItem>
          <MenuItem onClick={handleClose}>
            <Avatar /> My account
          </MenuItem>
          <Divider />

          <MenuItem onClick={handleLogout}>
            <ListItemIcon>
              <FiLogOut size={20} />
            </ListItemIcon>
            Logout
          </MenuItem>
        </Menu>
      </>
    )
  );
};

export default ProfileSection;
