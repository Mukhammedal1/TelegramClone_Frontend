import styled from "styled-components";

export const ChatWrapper = styled.div`
  height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #151821;
`;
export const ProfileWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 15px;
  border-bottom: 2px solid #232633;
`;

export const ImgNameWrapper = styled.div`
  img {
    width: 55px;
    height: 55px;
    border-radius: 50%;
    object-fit: cover;
  }
  display: flex;
  justify-content: flex-start;
  gap: 20px;
  align-items: center;
`;
export const NameStatusWrapper = styled.div`
  span {
    font-size: 20px;
    font-weight: 600;
    color: #ffffff;
  }
  .on {
    color: #1e3a8a;
  }
  .off {
    color: gray;
  }
`;
export const CallWrapper = styled.div`
  width: 10%;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const ContentWrapper = styled.div`
  flex: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 3px;
  overflow-y: auto;
  padding: 10px;
  background-color: #111318;
  margin-top: auto;
  scroll-behavior: smooth;

  .right {
    position: relative;
    align-self: flex-end;
    background: #0299cc;
    color: #fff;
    padding: 2px 5px;
    font-family: Arial;
    font-size: 14px;
    word-wrap: break-word;
    line-height: 20px;
    max-width: 50%;
    border-radius: 10px 8px 0px 8px;
    padding: 5px 8px;
  }

  .left {
    position: relative;
    align-self: flex-start;
    background: white;
    color: black;
    padding: 2px 5px;
    font-family: Arial;
    font-size: 14px;
    word-wrap: break-word;
    line-height: 20px;
    max-width: 50%;
    border-radius: 8px 8px 8px 0px;
    padding: 5px 8px;
  }
`;
export const SendWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 55px;
  padding: 0px 20px;
  border-top: 2px solid #232633;
`;

export const InputAudio = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  /* border: 1px solid gray; */
  border-radius: 15px;
  width: 90%;
  height: 28px;
  padding: 0px 20px;
  background-color: #24272e;
  input {
    outline: none;
    border: none;
    font-size: 16px;
    width: 95%;
    background-color: #24272e;
    color: white;
  }
`;
export const RightMessageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  position: relative;
  align-self: flex-end;
  background: #2563eb;
  color: #ffffff;
  font-family: Arial;
  font-size: 14px;
  word-wrap: break-word;
  max-width: 50%;
  border-radius: 10px 10px 0px 10px;
  padding: 5px 8px;
  .time {
    align-self: flex-end;
    font-size: 11px;
    color: #bfdbfe;
  }
`;

export const LeftMessageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  position: relative;
  align-self: flex-start;
  background: #1f2937;
  color: #e5e7eb;
  font-family: Arial;
  font-size: 14px;
  word-wrap: break-word;
  max-width: 50%;
  border-radius: 10px 10px 10px 0px;
  padding: 5px 8px;
  .time {
    align-self: flex-end;
    font-size: 11px;
    color: #9ca3af;
  }
`;

export const TimeTrueWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 3px;
`;
// export const ChatWrapper = styled.div``;
// export const ChatWrapper = styled.div``;
// export const ChatWrapper = styled.div``;
// export const ChatWrapper = styled.div``;
// export const ChatWrapper = styled.div``;
// export const ChatWrapper = styled.div``;
// export const ChatWrapper = styled.div``;
