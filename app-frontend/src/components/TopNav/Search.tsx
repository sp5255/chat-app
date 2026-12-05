"use client";
import { stringToColor } from "@/lib/avatarString";
import { getUser } from "@/lib/features/auth/authSlice";
import { addChats } from "@/lib/features/chats/chatSlice";
import { fetchUtil } from "@/lib/fetch-utility";
import {
  Avatar,
  ClickAwayListener,
  Divider,
  Fade,
  List,
  ListItem,
  ListItemAvatar,
  ListItemButton,
  ListItemText,
  Paper,
  Popover,
  Popper,
  Tooltip,
  Typography,
} from "@mui/material";
import React, {
  Fragment,
  MouseEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { IoSearch } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";

const Search = ({ wrapperClassName }: { wrapperClassName: string }) => {
  const user = useSelector(getUser);
  const [searchQuery, setSearchQuery] = useState("");
  const [users, setUsers] = useState<any[]>([]);
  const timer = useRef<any>(null);
  const searchBarRef = useRef<HTMLInputElement>(null);
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const [open, setOpen] = useState(false);

  const dispatch = useDispatch();



  const handlePeopleClick = async (id: any) => {

    dispatch(addChats({payload: }))

    const data = await fetchUtil("http://localhost:5500/conversation/new", {
      body: JSON.stringify({ participants: [id, user?._id] }),
      method: "POST",
    });
    console.log("people click : ", data);
  };

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
    setOpen(true);
  };

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setUsers([]);
      return;
    }
    (() => {
      try {
        if (timer?.current) clearTimeout(timer?.current);
        timer.current = setTimeout(async () => {
          const data = await fetchUtil(
            `${process.env.NEXT_PUBLIC_NODE_URL}/user?name=${encodeURIComponent(searchQuery)}`,
            { method: "GET" },
          );

          console.log("search data : ", data);
          setUsers(data.user || []);
        }, 800);
      } catch (error) {
        console.error("Error fetching search results:", error);
      }
    })();
  }, [searchQuery]);

  return (
    <div
      className={`bg-surface-tertiary h-fit flex items-center gap-2 py-2 px-3 max-w-2xl flex-1 rounded-lg relative ${wrapperClassName}`}
      ref={searchBarRef}
    >
      <IoSearch size={20} className="text-text-secondary" />
      <input
        type="text"
        placeholder="Search people..."
        className="outline-none text-text-primary flex-1"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      {/* TODO: use Popover instead of Popper */}

      {users.length > 0 && (
        <ClickAwayListener
          onClickAway={() => {
            setUsers([]);
          }}
        >
          <List
            sx={{
              width: "100%",
              // maxWidth: 360,
              bgcolor: "background.paper",
              position: "absolute",
              zIndex: 10,
              top: "100%",
              left: 0,
              borderRadius: "0 0 8px 8px",
            }}
          >
            {users.map((user, idx) => {
              return (
                <Fragment key={user._id}>
                  <Tooltip title="Click to start chat" arrow placement="right">
                    <ListItemButton
                      sx={{ borderRadius: 1.5 }}
                      onClick={() => handlePeopleClick(user._id)}
                    >
                      <ListItemAvatar>
                        <Avatar
                          alt={user?.name}
                          sx={{
                            textTransform: "capitalize",
                            backgroundColor: stringToColor(user?.name),
                          }}
                        >
                          {user?.name?.[0]}
                        </Avatar>
                      </ListItemAvatar>
                      <Typography
                        variant="body1"
                        color="text.primary"
                        className="capitalize"
                      >
                        {user?.name}
                      </Typography>
                    </ListItemButton>
                  </Tooltip>

                  {idx === user.length - 1 && (
                    <Divider variant="inset" component="li" />
                  )}
                </Fragment>
              );
            })}
          </List>
        </ClickAwayListener>
      )}
    </div>
  );
};

export default Search;
