"use client";

import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import {
  CallWrapper,
  ChatWrapper,
  ContentWrapper,
  ImgNameWrapper,
  InputAudio,
  NameStatusWrapper,
  ProfileWrapper,
  RightMessageWrapper,
  SendWrapper,
  TimeTrueWrapper,
} from "./newUserChat.style";
import { LeftMessageWrapper } from "../chat.style";
import {
  FaMicrophone,
  FaPhone,
  FaTelegramPlane,
  FaVideo,
} from "react-icons/fa";
import { MdDone, MdDoneAll, MdMoreHoriz } from "react-icons/md";
import { FiSmile } from "react-icons/fi";
import { socket } from "../../../socket/socket";
import { useGetUserById } from "../../../hooks/useUsers";
import { useGetChatBySenderReceiver } from "../../../hooks/useChats";
import { Message } from "../../../config/types";

export default function NewUserChatPage() {
  const router = useRouter();
  const newUserId = Number(router.query.id);
  const [userId, setUserId] = useState<number | null>(null);
  const [chatId, setChatId] = useState<number | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isOnline, setIsOnline] = useState(false);
  const canFetchChat = Boolean(userId && newUserId);

  const { data: receiver, isLoading } = useGetUserById(newUserId ?? 0);
  const { data: chat, isLoading: chatLoading } = useGetChatBySenderReceiver({
    sender: userId ?? 2,
    receiver: newUserId ?? 0,
  });

  // User ID olish
  useEffect(() => {
    const id = localStorage.getItem("user_id");
    if (id) setUserId(Number(id));
  }, []);

  useEffect(() => {
    setMessages([]); // 🔥 eski chatni tozalaydi
    setChatId(null);
  }, [newUserId]);

  // Receiver online status
  useEffect(() => {
    if (!receiver) return;
    setIsOnline(receiver.is_online);
  }, [receiver]);

  // Socket user status listener
  useEffect(() => {
    const handleUserStatus = ({
      userId,
      status,
    }: {
      userId: number;
      status: boolean;
    }) => {
      if (userId === newUserId) setIsOnline(status);
    };
    socket.on("user_status", handleUserStatus);
    return () => {
      socket.off("user_status", handleUserStatus);
    };
  }, [newUserId]);

  useEffect(() => {
    const handleChatId = (chatId: number) => {
      setChatId(chatId);
      socket.emit("join_chat", chatId);
    };
    socket.on("chat_created", handleChatId);
    return () => {
      socket.off("chat_created", handleChatId);
    };
  }, []);

  // Chatni yangilash va eski xabarlarni set qilish
  useEffect(() => {
    if (!chat?.id) return;

    setChatId(chat.id);
    setMessages(
      chat.messages ? [...chat.messages].sort((a, b) => a.id - b.id) : [],
    );

    // Har safar chatId o‘zgarganda socket join qilish
    socket.emit("join_chat", chat.id);
    //  return () => {
    //    socket.emit("leave_chat", chat.id); // 🔥 juda muhim
    //  };
  }, [chat?.id]);

  // Socket orqali yangi xabarlarni qabul qilish
  useEffect(() => {
    if (!chatId) return;

    const handleNewMessage = (message: Message) => {
      if (message.chat.id !== chatId) return;
      setMessages((prev) => {
        // Duplicate oldin tekshirish
        if (prev.some((m) => m.id === message.id)) return prev;
        return [...prev, message];
      });
    };

    socket.on("new_message", handleNewMessage);
    return () => {
      socket.off("new_message", handleNewMessage);
    };
  }, [chatId]);

  useEffect(() => {
    if (!chatId || !userId) return;

    socket.emit("message_read", {
      chatId,
      readerId: userId,
    });
  }, [chatId, userId]);

  useEffect(() => {
    socket.on("new_chat", (chat) => {
      setChatId(chat.id);
      socket.emit("join_chat", chat.id);
    });
    return () => {
      socket.off("new_chat");
    };
  }, []);

  useEffect(() => {
    const handleReadUpdate = ({
      chatId: updatedChatId,
    }: {
      chatId: number;
    }) => {
      if (updatedChatId !== chatId) return;

      setMessages((prev) =>
        prev.map((msg) => (msg.sender.id === userId ? { ...msg } : msg)),
      );
    };

    socket.on("message_read_update", handleReadUpdate);

    return () => {
      socket.off("message_read_update", handleReadUpdate);
    };
  }, [chatId, userId]);

  // Xabar yuborish
  const sendMessage = () => {
    console.log(input, userId);
    if (!input.trim() || !userId || !newUserId) return;
    socket.emit("send_message", {
      sender: userId,
      receiver: newUserId,
      content: input,
    });
    setInput("");
  };

  if (isLoading || chatLoading) {
    return (
      <ChatWrapper>
        <div style={{ padding: 20, textAlign: "center", color: "#999" }}>
          Loading...
        </div>
      </ChatWrapper>
    );
  }

  return (
    <ChatWrapper>
      <ProfileWrapper>
        <ImgNameWrapper>
          <img
            src={`${process.env.NEXT_PUBLIC_BASE_URL}/${receiver?.image}`}
            alt="avatar"
          />
          <NameStatusWrapper>
            <span>{receiver?.name}</span>
            {isOnline ? (
              <p className="on">online</p>
            ) : (
              <p className="off">offline</p>
            )}
          </NameStatusWrapper>
        </ImgNameWrapper>
        <CallWrapper>
          <FaPhone
            color="#9CA3AF"
            size={20}
            style={{ transform: "rotate(100deg)" }}
          />
          <FaVideo color="#9CA3AF" size={20} style={{ cursor: "pointer" }} />
          <MdMoreHoriz
            color="#9CA3AF"
            size={20}
            style={{ cursor: "pointer" }}
          />
        </CallWrapper>
      </ProfileWrapper>

      <ContentWrapper>
        {messages.length === 0 ? (
          <p style={{ textAlign: "center", color: "#999" }}>No messages yet</p>
        ) : (
          messages.map((message) =>
            message.sender.id === userId ? (
              <RightMessageWrapper key={message.id}>
                <span>{message.content}</span>
                <TimeTrueWrapper>
                  <span className="time">
                    {new Date(message.createdAt).toLocaleTimeString("uz-UZ", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                  {message.is_read ? (
                    <MdDoneAll size={16} />
                  ) : (
                    <MdDone size={16} />
                  )}
                </TimeTrueWrapper>
              </RightMessageWrapper>
            ) : (
              <LeftMessageWrapper key={message.id}>
                <span>{message.content}</span>
                <TimeTrueWrapper>
                  <span className="time">
                    {new Date(message.createdAt).toLocaleTimeString("uz-UZ", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </TimeTrueWrapper>
              </LeftMessageWrapper>
            ),
          )
        )}
      </ContentWrapper>

      <SendWrapper>
        <FiSmile color="gray" size={22} style={{ cursor: "pointer" }} />
        <InputAudio>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                sendMessage();
              }
            }}
            placeholder="Message..."
          />
          <FaMicrophone color="gray" style={{ cursor: "pointer" }} />
        </InputAudio>
        <FaTelegramPlane
          color="#0088cc"
          size={22}
          onClick={sendMessage}
          style={{ cursor: "pointer" }}
        />
      </SendWrapper>
    </ChatWrapper>
  );
}
