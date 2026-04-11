import "@/styles/globals.css";
import "../styles/globals.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { AppProps } from "next/app";
import { ToastContainer } from "react-toastify";
import { useEffect } from "react";
import { socket } from "@/socket/socket";

const queryClient = new QueryClient();

export default function App({ Component, pageProps }: AppProps) {
  useEffect(() => {
    const userId = localStorage.getItem("user_id");
    if (userId && !socket.connected) {
      socket.io.opts.query = { userId };
      socket.connect();
    }
  }, []);
  return (
    <QueryClientProvider client={queryClient}>
      <Component {...pageProps} />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        style={{ width: "600px" }}
      />
    </QueryClientProvider>
  );
}
