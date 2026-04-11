import { useGetAllChatBySender } from "../../hooks/useChats";
import {
  ChatListBarWrapper,
  Container,
  ContentBar,
  FlexWrapper,
  MessageCount,
  ReceiverChatWrapper,
  SearchWrapper,
  TextWrapper,
  UserFlexWrapper,
  UserProfileWrapper,
} from "./layout.style";
import { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";
import { FiMenu, FiSearch, FiX } from "react-icons/fi";
import { useGetAllUser, useGetUserById } from "../../hooks/useUsers";
import { socket } from "../../socket/socket";

const LayoutPage = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const [user_id, setUserId] = useState<number | null>(null);
  const [isChats, setIsChats] = useState(true);
  const [searchEmail, setSearchEmail] = useState("");
  const { data: users = [], isLoading: usersLoading } = useGetAllUser();
  const { data, isLoading } = useGetAllChatBySender(user_id ?? 0);
  const [chats, setChats] = useState<any[]>([]);
  const [usersStatus, setUsersStatus] = useState<Record<number, boolean>>({});
  const { data: user, isLoading: userLoading } = useGetUserById(user_id ?? 0);

  useEffect(() => {
    const id = localStorage.getItem("user_id");
    if (id) setUserId(Number(id));
  }, []);

  const filteredUsers = useMemo(() => {
    return users
      .filter((user: any) => user.id !== user_id) // o'zini chiqarma
      .filter((user: any) =>
        user.username
          .toLowerCase()
          .trim()
          .includes(searchEmail.toLowerCase().trim()),
      );
  }, [users, searchEmail, user_id]);

  useEffect(() => {
    if (data) {
      setChats(data);
    }
  }, [data]);

  useEffect(() => {
    socket.on("online_users", (users: number[]) => {
      const map: Record<number, boolean> = {};
      users.forEach((id) => {
        map[id] = true;
      });
      setUsersStatus(map);
    });

    socket.on("user_status", ({ userId, status }) => {
      setUsersStatus((prev) => ({
        ...prev,
        [userId]: status,
      }));
    });

    return () => {
      socket.off("online_users");
      socket.off("user_status");
    };
  }, []);

  useEffect(() => {
    socket.on("new_chat", (chat) => {
      setChats((prev) => {
        const exists = prev.find((c) => c.id === chat.id);
        if (exists) return prev;
        return [chat, ...prev];
      });
    });

    return () => {
      socket.off("new_chat");
    };
  }, []);

  useEffect(() => {
    if (searchEmail.trim().length > 0) {
      setIsChats(false);
    } else {
      setIsChats(true);
    }
  }, [searchEmail]);

  const handleClick = (id: number) => {
    router.push(`/chat/${id}`);
  };

  const handleClickNewUserChat = (id: number) => {
    setSearchEmail("");
    router.push(`/newChat/${id}`);
  };

  return (
    <Container>
      <ChatListBarWrapper>
        {user ? (
          <UserProfileWrapper>
            <UserFlexWrapper>
              <img
                src={`${process.env.NEXT_PUBLIC_BASE_URL}/${user.image}`}
                alt="avatar"
              />
              <div>
                <span>{user.name}</span>
                <p>@{user.username}</p>
              </div>
            </UserFlexWrapper>
            <FiMenu size={24} color="#9CA3AF" style={{ cursor: "pointer" }} />
          </UserProfileWrapper>
        ) : (
          <p>Loading...</p>
        )}
        <SearchWrapper>
          <FiSearch color="gray" />
          <input
            type="text"
            placeholder="Search user by @username..."
            value={searchEmail}
            onChange={(e) => setSearchEmail(e.target.value)}
          />
          <div className="x-div">
            <FiX color="gray" style={{ cursor: "pointer" }} />
          </div>
        </SearchWrapper>
        {!isChats &&
          (usersLoading ? (
            "Loading..."
          ) : filteredUsers.length === 0 ? (
            <p className="not-found">User doesn't exist</p>
          ) : (
            filteredUsers.map((user: any, index: number) => {
              return (
                <ReceiverChatWrapper
                  key={user.id}
                  onClick={() => handleClickNewUserChat(user.id)}
                  style={{
                    borderTop: index === 0 ? "1px solid #232633" : "none",
                  }}
                >
                  <FlexWrapper>
                    <img
                      src={`${process.env.NEXT_PUBLIC_BASE_URL}/${user.image}`}
                      alt="avatar"
                    />
                    <TextWrapper>
                      <span>{user.name}</span>
                    </TextWrapper>
                  </FlexWrapper>
                </ReceiverChatWrapper>
              );
            })
          ))}
        {isChats ? (
          <div className="chatswrapper">
            {isLoading
              ? "Loading..."
              : chats.map((chat: any, index: number) => {
                  const unreadCount = chat?.messages?.filter(
                    (msg: any) => !msg.is_read,
                  ).length;
                  return (
                    <ReceiverChatWrapper
                      key={chat.id}
                      onClick={() => handleClick(chat.id)}
                      style={{
                        borderTop: index === 0 ? "1px solid #232633" : "none",
                      }}
                    >
                      <FlexWrapper>
                        <div
                          style={{
                            position: "relative",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                          }}
                        >
                          <img
                            src={`${process.env.NEXT_PUBLIC_BASE_URL}/${
                              chat.sender.id === user_id
                                ? chat.receiver.image
                                : chat.sender.image
                            }`}
                            alt="avatar"
                          />

                          {usersStatus[
                            chat.sender.id === user_id
                              ? chat.receiver.id
                              : chat.sender.id
                          ] === true && <span className="online-dot" />}
                        </div>
                        <TextWrapper>
                          <span>
                            {chat.sender.id === user_id
                              ? chat.receiver.name
                              : chat.sender.name}
                          </span>
                          <p>
                            {chat.messages?.[0]?.content || "No messages yet"}
                          </p>
                        </TextWrapper>
                      </FlexWrapper>
                      {unreadCount > 0 ? (
                        <MessageCount>
                          <p>{unreadCount}</p>
                        </MessageCount>
                      ) : null}
                    </ReceiverChatWrapper>
                  );
                })}
          </div>
        ) : null}
      </ChatListBarWrapper>
      <ContentBar>{children}</ContentBar>
    </Container>
  );
};

export default LayoutPage;
