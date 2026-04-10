import "@/styles/globals.css";
import "../styles/globals.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { AppProps } from "next/app";
import { ToastContainer } from "react-toastify";

export default function App({ Component, pageProps }: AppProps) {
 const queryClient = new QueryClient();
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
