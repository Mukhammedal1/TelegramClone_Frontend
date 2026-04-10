import {  Message, UpdateInterface, User } from "../config/types";
import instance from "./instance";

export const createMessage = async (data: Message) => {
  try {
    const res = await instance.post("/messages", data);
    return res.data;
  } catch (e) {
    throw e;
  }
};

export const getAllMessage = async () => {
  try {
    const res = await instance.get("/messages");
    return res.data;
  } catch (e) {
    throw e;
  }
};

export const getMessageById = async (id: number) => {
  try {
    const res = await instance.get(`/messages/${id}`);
    return res.data;
  } catch (e) {
    throw e;
  }
};

export const updateMessage = async ({ id, data }: UpdateInterface) => {
  try {
    const res = await instance.patch(`/messages/${id}`, data);
    return res.data;
  } catch (e) {
    throw e;
  }
};

export const deleteMessage = async (id: number) => {
  try {
    const res = await instance.delete(`/messages/${id}`);
    return res.data;
  } catch (e) {
    throw e;
  }
};
