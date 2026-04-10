import { useMutation, useQuery } from "@tanstack/react-query";
import {
  createChat,
  deleteChat,
  getAllChat,
  getAllChatBySender,
  getChatById,
  getChatBySenderReceiver,
  updateChat,
} from "../api/chats";

export const useCreateChat = () => {
  return useMutation({
    mutationFn: createChat,
  });
};

export const useGetChatById = (id: number) => {
  return useQuery({
    queryKey: ["Chat", id],
    queryFn: () => getChatById(id),
    enabled: !!id,
  });
};

export const useUpdateChat = () => {
  return useMutation({
    mutationFn: updateChat,
  });
};

export const useDeleteChat = () => {
  return useMutation({
    mutationFn: deleteChat,
  });
};

export const useGetAllChat = () => {
  return useQuery({
    queryKey: ["Chat"],
    queryFn: getAllChat,
  });
};

export const useGetAllChatBySender = (id: number) => {
  return useQuery({
    queryKey: ["SenderChats", id],
    queryFn: () => getAllChatBySender(id),
    enabled: !!id,
  });
};

export const useGetChatBySenderReceiver = (data: {
  sender: number;
  receiver: number;
}) => {
  return useQuery({
    queryKey: ["SenderReceiverChats", data],
    queryFn: () => getChatBySenderReceiver(data),
    enabled: !!data,
  });
};
