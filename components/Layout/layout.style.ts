import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: stretch;
  min-width: 350px;
`;
export const ChatListBarWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1px;
  width: 35%;
  min-width: 250px;
  height: 100vh;
  border-right: 1px solid #232633;
  background-color: #151821;
  .chatswrapper {
    cursor: pointer;
    overflow-y: auto;
    :hover {
      background-color: #1e3a8a;
    }
  }
  p.not-found {
    color: white;
    margin: 0 auto;
  }
`;
export const ContentBar = styled.div`
  width: 70%;
  min-width: 150px;
`;
export const ReceiverChatWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 15px;
  align-items: center;
  width: 100%;
  height: 58px;
  border-bottom: 1px solid #232633;
  padding: 0px 10px;
  overflow: hidden;
  box-sizing: border-box;
`;

export const TextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1; // ota container kengligiga moslashadi
  min-width: 0; // MUHIM: ellipsis ishlashi uchun

  span {
    display: block; // inline-block ham bo‘ladi
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    color: #fff;
    font-size: 18px;
  }

  p {
    display: block;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    color: gray;
    font-size: 14px;
  }
`;

export const SearchWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 90%;
  background-color: #24272e;
  padding: 8px 10px;
  border-radius: 15px;
  margin: 10px auto;
  input {
    outline: none;
    background-color: #24272e;
    border: none;
    width: 250px;
    font-size: 17px;
    color: #ffffff;
  }
  .x-div {
    display: flex;
    align-items: center;
    background-color: #151821;
    border-radius: 50%;
    padding: 2px;
  }
`;
export const FlexWrapper = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 15px;
  img {
    width: 45px;
    height: 45px;
    border-radius: 50%;
    object-fit: cover;
  }
  .online-dot {
    position: absolute;
    bottom: 2px;
    right: 2px;
    width: 10px;
    height: 10px;
    background-color: #1e3a8a;
    border-radius: 50%;
    border: 1px solid #0f172a;
  }
`;
export const MessageCount = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background-color: #0088cc;
  p {
    font-size: 13px;
    color: white;
  }
`;
export const UserProfileWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 15px;
  align-items: center;
  width: 100%;
  /* height: 65px; */
  border-bottom: 1px solid #232633;
  padding: 10px 15px;
  overflow: hidden;
  box-sizing: border-box;
  img {
    width: 55px;
    height: 55px;
    object-fit: cover;
    border-radius: 50%;
  }
  span {
    font-size: 20px;
    color: white;
  }
  p {
    color: #0088cc;
    cursor: pointer;
  }
`;
export const UserFlexWrapper = styled.div`
  display: flex;
  justify-content: flex-start;
  gap: 15px;
  align-items: center;
`;
// export const Container = styled.div``;
// export const Container = styled.div``;
