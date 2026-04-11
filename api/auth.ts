import { toast } from "react-toastify";
import instance from "./instance";
import { RegisterData, SignInData } from "../config/types";
import { socket } from "@/socket/socket";

interface RefreshTokenData {
  adminId: string;
}
export const signIn = async (data: SignInData) => {
  try {
    const res = await instance.post("/auth/signin", data);
    localStorage.setItem("access_token", res.data.access_token);
    localStorage.setItem("user_id", res.data.user_id);

    socket.io.opts.query = { userId: res.data.user_id };
    socket.connect();

    return res.data;
  } catch (e: any) {
    throw e;
  }
};

export const register = async (data: RegisterData) => {
  try {
    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("username", data.username);
    formData.append("password", data.password);

    if (data.image) {
      formData.append("image", data.image);
    }

    const res = await instance.post("/auth/register", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return res.data;
  } catch (e: any) {
    throw e;
  }
};

// export const signOut = async () => {
//   try {
//     const adminId = localStorage.getItem("adminId");
//     await instance.post("/admin_auth/signout", { adminId });
//     localStorage.removeItem("access_token");
//     localStorage.removeItem("adminId");
//     // toast.success("Logged out");
//   } catch (e) {
//     toast.error("Logout xato");
//   }
// };

// export const refreshToken = async () => {
//   try {
//     const adminId = localStorage.getItem("adminId");
//     const res = await instance.post("/admin_auth/refresh", { adminId });
//     localStorage.setItem("access_token", res.data.access_token);
//     return res.data;
//   } catch (e) {
//     localStorage.removeItem("access_token");
//     localStorage.removeItem("adminId");
//     toast.error("Session expired. Qayta login qiling.");
//     throw e;
//   }
// };
