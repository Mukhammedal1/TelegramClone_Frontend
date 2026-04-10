import ChatPage from "../../app/Chat/chat";
import NewUserChatPage from "../../app/Chat/newUserChat/newUserChat";
import LayoutPage from "../../components/Layout/layout";

export default function NewChat() {
  return (
    <LayoutPage>
      <NewUserChatPage />
    </LayoutPage>
  );
}
