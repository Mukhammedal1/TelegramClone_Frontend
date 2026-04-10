import { useRouter } from "next/router";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useGetChatById } from "../../hooks/useChats";
import {
  CallWrapper,
  ChatWrapper,
  ContentWrapper,
  ImgNameWrapper,
  InputAudio,
  LeftMessageWrapper,
  NameStatusWrapper,
  ProfileWrapper,
  RightMessageWrapper,
  SendWrapper,
  TimeTrueWrapper,
} from "./chat.style";
import { socket } from "../../socket/socket";
import { Message } from "../../config/types";
import {
  FaMicrophone,
  FaPhone,
  FaTelegramPlane,
  FaVideo,
} from "react-icons/fa";
import { MdDone, MdDoneAll, MdMoreHoriz } from "react-icons/md";
import { FiSmile } from "react-icons/fi";
import Picker from "@emoji-mart/react";
import data from "@emoji-mart/data";

export default function ChatPage() {
  const router = useRouter();
  const [user_id, setUserId] = useState<number | null>(null);
  const chatId = Number(router.query.id);
  const { data: chat, isLoading } = useGetChatById(chatId!);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);

  // useEffect(() => {
  //   // sahifaga kirganda
  //   if (!socket.connected) {
  //     socket.connect();
  //   }

  //   // sahifadan chiqganda
  //   return () => {
  //     socket.disconnect();
  //   };
  // }, []);

  // LocalStorage dan user_id olish
  useEffect(() => {
    const id = localStorage.getItem("user_id");
    if (id) setUserId(Number(id));
  }, []);

  // Socket join va listener
  useEffect(() => {
    if (!chatId) return;
    socket.emit("join_chat", chatId);

    const handleNewMessage = (message: Message) => {
      if (message.chat.id !== chatId) return;

      setMessages((prev) => {
        // duplicate tekshirish
        if (prev.some((m) => m.id === message.id)) return prev;
        return [...prev, message];
      });
    };
    socket.on("new_message", handleNewMessage);

    return () => {
      socket.off("new_message", handleNewMessage);
    };
  }, [chatId]);

  // Chat ma’lumotlarini set qilish
  useEffect(() => {
    if (chat?.messages) {
      setMessages([...chat.messages].sort((a, b) => a.id - b.id));
    } else {
      setMessages([]);
    }
  }, [chat]);

  useEffect(() => {
    if (!chatId || !user_id) return;

    socket.emit("message_read", {
      chatId,
      readerId: user_id,
    });
  }, [chatId, user_id]);

  useEffect(() => {
    const handleReadUpdate = ({
      chatId: updatedChatId,
    }: {
      chatId: number;
    }) => {
      if (updatedChatId !== chatId) return;

      setMessages((prev) =>
        prev.map((msg) =>
          msg.sender.id === user_id ? { ...msg, is_read: true } : msg,
        ),
      );
    };

    socket.on("message_read_update", handleReadUpdate);

    return () => {
      socket.off("message_read_update", handleReadUpdate);
    };
  }, [chatId, user_id]);

  // Message jo'natish
  const sendMessage = () => {
    if (!input.trim() || !user_id || !chatId) return;

    socket.emit("send_message", {
      sender: user_id,
      receiver: chat?.sender.id === user_id ? chat.receiver.id : chat.sender.id,
      content: input,
    });

    setInput("");
  };

  if (!chatId)
    return (
      <ChatWrapper>
        <div style={{ padding: 20, textAlign: "center", color: "#999" }}>
          Please select a chat
        </div>
      </ChatWrapper>
    );

  if (isLoading)
    return (
      <ChatWrapper>
        <div style={{ padding: 20, textAlign: "center", color: "#999" }}>
          Loading...
        </div>
      </ChatWrapper>
    );

  return (
    <ChatWrapper>
      <ProfileWrapper>
        <ImgNameWrapper>
          <img
            src={`${process.env.NEXT_PUBLIC_BASE_URL}/${
              chat.sender.id === user_id
                ? chat.receiver.image
                : chat.sender.image
            }`}
            alt="avatar"
          />
          <NameStatusWrapper>
            <span>
              {chat.sender.id === user_id
                ? chat.receiver.name
                : chat.sender.name}
            </span>
            {chat.sender.id === user_id ? (
              chat.receiver.is_online ? (
                <p className="on">online</p>
              ) : (
                <p className="off">offline</p>
              )
            ) : chat.sender.is_online ? (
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
            message.sender.id === user_id ? (
              <RightMessageWrapper>
                <span>{message.content}</span>
                <TimeTrueWrapper>
                  <span className="time">
                    {new Date(message.createdAt).toLocaleTimeString("uz-UZ", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                  {message.is_read ? (
                    <MdDoneAll /> // ✓✓ ko‘k
                  ) : (
                    <MdDone /> // ✓ kulrang
                  )}
                </TimeTrueWrapper>
              </RightMessageWrapper>
            ) : (
              <LeftMessageWrapper>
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
        <FiSmile
          color="gray"
          size={22}
          style={{ cursor: "pointer" }}
          onClick={() => setShowEmoji((prev) => !prev)}
        />
        {showEmoji && (
          <div
            style={{ position: "absolute", bottom: 70, right: 20, zIndex: 100 }}
          >
            <Picker
              data={data}
              onEmojiSelect={(emoji: any) => {
                setInput((prev) => prev + emoji.native);
                setShowEmoji(false);
              }}
            />
          </div>
        )}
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
