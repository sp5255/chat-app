"use client";
import { stringToColor } from "@/lib/avatarString";
import { getUser } from "@/slices/features/auth/authSlice";

import { fetchUtil } from "@/lib/fetch-utility";
import {
  Avatar,
  ClickAwayListener,
  Divider,
  List,
  ListItemAvatar,
  ListItemButton,
  Tooltip,
  Typography,
} from "@mui/material";
import { Fragment, useEffect, useRef, useState } from "react";
import { IoSearch } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { addChat } from "@/slices/features/chats/chatSlice";

const Search = ({ wrapperClassName }: { wrapperClassName: string }) => {
  const user = useSelector(getUser);
  const [searchQuery, setSearchQuery] = useState("");
  const [users, setUsers] = useState<any[]>([]);
  const timer = useRef<any>(null);
  const searchBarRef = useRef<HTMLInputElement>(null);

  const dispatch = useDispatch();

  const handlePeopleClick = async (id: any) => {
    const data = await fetchUtil("http://localhost:5500/conversation/new", {
      body: JSON.stringify({ participants: [id, user?._id] }),
      method: "POST",
    });

    dispatch(addChat(data.data));
    setUsers([]);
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

          setUsers(data.user || []);
        }, 800);
      } catch (error) {
        console.error("Error fetching search results:", error);
      }
    })();
  }, [searchQuery]);

  if (!user.name) return <></>;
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
