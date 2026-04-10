import { useMutation } from "@tanstack/react-query";
import { register, signIn } from "../api/auth";

export const useSignIn = () => {
  return useMutation({
    mutationFn: signIn,
  });
};

export const useRegister = () =>
  useMutation({
    mutationFn: register,
  });

// export const useSignOut = () => {
//   return useMutation({
//     mutationFn: signOut,
//   });
// };

// export const useRefreshToken = () => {
//   return useMutation({
//     mutationFn: refreshToken,
//   });
// };
