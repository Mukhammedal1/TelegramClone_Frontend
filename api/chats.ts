import { Chat, UpdateInterface, User } from "../config/types";
import instance from "./instance";

export const createChat = async (data: Chat) => {
  try {
    const res = await instance.post("/chats", data);
    return res.data;
  } catch (e) {
    throw e;
  }
};

export const getChatBySenderReceiver = async (data: {
  sender: number;
  receiver: number;
}) => {
  try {
    const res = await instance.post("/chats/senderreceiverChats", data);
    return res.data;
  } catch (e) {
    throw e;
  }
};

export const getAllChat = async () => {
  try {
    const res = await instance.get("/chats");
    return res.data;
  } catch (e) {
    throw e;
  }
};

export const getAllChatBySender = async (id: number) => {
  try {
    const res = await instance.get(`/chats/senderChats/${id}`);
    return res.data;
  } catch (e) {
    throw e;
  }
};

export const getChatById = async (id: number) => {
  try {
    const res = await instance.get(`/chats/${id}`);
    return res.data;
  } catch (e) {
    throw e;
  }
};

export const updateChat = async ({ id, data }: UpdateInterface) => {
  try {
    const res = await instance.patch(`/chats/${id}`, data);
    return res.data;
  } catch (e) {
    throw e;
  }
};

export const deleteChat = async (id: number) => {
  try {
    const res = await instance.delete(`/chats/${id}`);
    return res.data;
  } catch (e) {
    throw e;
  }
};
