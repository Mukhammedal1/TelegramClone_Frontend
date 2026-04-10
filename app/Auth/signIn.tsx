import React, { useState } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  LinkText,
  PageWrapper,
  Title,
} from "./signIn.style";
import { useSignIn } from "../../hooks/useAuth";
import { toast } from "react-toastify";
import { useRouter } from "next/router";
import { FaTelegramPlane } from "react-icons/fa";
import styled from "styled-components";

const LogoWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  margin-bottom: 28px;
`;

const LogoCircle = styled.div`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: #0088cc;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const AppName = styled.h1`
  color: #fff;
  font-size: 22px;
  font-weight: 600;
  margin: 0;
  text-align: center;
`;

const SubTitle = styled.p`
  color: #64748b;
  font-size: 14px;
  margin: 4px 0 0;
  text-align: center;
`;

const SignInPage = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { mutate: signIn, isPending } = useSignIn();

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    signIn(
      { email, password },
      {
        onSuccess: () => {
          router.push("/chatlist");
          toast.success("Tizimga kirildi");
        },
        onError: (e: any) => {
          toast.error(e.response?.data?.message);
        },
      },
    );
  };

  return (
    <PageWrapper>
      <Card>
        {/* Logo va nom */}
        <LogoWrapper>
          <LogoCircle>
            <FaTelegramPlane color="white" size={30} />
          </LogoCircle>
          <div>
            <AppName>Telegram Clone</AppName>
            <SubTitle>Hisobingizga kiring</SubTitle>
          </div>
        </LogoWrapper>

        <Form onSubmit={handleSignIn}>
          <Input
            value={email}
            type="email"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            value={password}
            type="password"
            placeholder="Parol"
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button type="submit">
            {isPending ? "Tekshirilmoqda..." : "Kirish"}
          </Button>
        </Form>

        <LinkText>
          Hisobingiz yo'qmi?{" "}
          <span onClick={() => router.push("/register")}>
            Ro'yxatdan o'ting
          </span>
        </LinkText>
      </Card>
    </PageWrapper>
  );
};

export default SignInPage;
