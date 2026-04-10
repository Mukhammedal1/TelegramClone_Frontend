import { useMutation, useQuery } from "@tanstack/react-query";
import { createMessage, deleteMessage, getAllMessage, getMessageById, updateMessage } from "../api/messages";

export const useCreateMessage = () => {
  return useMutation({
    mutationFn: createMessage,
  });
};

export const useGetMessageById = (id: number) => {
  return useQuery({
    queryKey: ["Message", id],
    queryFn: () => getMessageById(id),
    enabled: !!id,
  });
};

export const useUpdateMessage = () => {
  return useMutation({
    mutationFn: updateMessage,
  });
};

export const useDeleteMessage = () => {
  return useMutation({
    mutationFn: deleteMessage,
  });
};

export const useGetAllMessage = () => {
  return useQuery({
    queryKey: ["Message"],
    queryFn: getAllMessage,
  });
};
