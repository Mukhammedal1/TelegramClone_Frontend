"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import {
  PageWrapper,
  Card,
  Title,
  Form,
  Input,
  Button,
  LinkText,
  AvatarWrapper,
  AvatarImage,
  HiddenInput,
  ErrorText,
  FlexWrapper,
} from "./register.style";
import { useRegister } from "../../../hooks/useAuth";
import { FaTelegramPlane } from "react-icons/fa";
import styled from "styled-components";

const LogoWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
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

export default function RegisterPage() {
  const router = useRouter();
  const { mutate: register, isPending } = useRegister();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    username?: string;
    password?: string;
    image?: string;
  }>({});

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
    setErrors((prev) => ({ ...prev, image: undefined }));
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: typeof errors = {};
    if (!name) newErrors.name = "Name is required";
    if (!email) newErrors.email = "Email is required";
    if (!username) newErrors.username = "Username is required";
    if (!password) newErrors.password = "Password is required";
    if (!image) newErrors.image = "Profile photo is required";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    register(
      { name, username, email, password, image },
      {
        onSuccess: () => router.push("/"),
        onError: (e: any) =>
          toast.error(e.response?.data?.message || "Registration failed"),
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
            <SubTitle>Yangi hisob yarating</SubTitle>
          </div>
        </LogoWrapper>

        <Form onSubmit={handleRegister}>
          {/* Avatar */}
          <AvatarWrapper hasError={!!errors.image}>
            {preview ? (
              <AvatarImage src={preview} />
            ) : (
              <span style={{ color: "#64748b" }}>Upload photo</span>
            )}
            <HiddenInput type="file" accept="image/*" onChange={handleImage} />
          </AvatarWrapper>
          {errors.image && <ErrorText>{errors.image}</ErrorText>}

          <FlexWrapper>
            <div>
              <Input
                value={name}
                hasError={!!errors.name}
                placeholder="Name"
                onChange={(e) => {
                  setName(e.target.value);
                  setErrors((prev) => ({ ...prev, name: undefined }));
                }}
              />
              {errors.name && <ErrorText>{errors.name}</ErrorText>}
            </div>

            <div>
              <Input
                value={username}
                hasError={!!errors.username}
                placeholder="Username"
                onChange={(e) => {
                  setUsername(e.target.value);
                  setErrors((prev) => ({ ...prev, username: undefined }));
                }}
              />
              {errors.username && <ErrorText>{errors.username}</ErrorText>}
            </div>
          </FlexWrapper>

          <FlexWrapper>
            <div>
              <Input
                value={email}
                type="email"
                hasError={!!errors.email}
                placeholder="Email"
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors((prev) => ({ ...prev, email: undefined }));
                }}
              />
              {errors.email && <ErrorText>{errors.email}</ErrorText>}
            </div>

            <div>
              <Input
                value={password}
                type="password"
                hasError={!!errors.password}
                placeholder="Password"
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrors((prev) => ({ ...prev, password: undefined }));
                }}
              />
              {errors.password && <ErrorText>{errors.password}</ErrorText>}
            </div>
          </FlexWrapper>

          <Button type="submit" disabled={isPending}>
            {isPending ? "Loading..." : "Register"}
          </Button>
        </Form>

        <LinkText>
          Already have an account?
          <span onClick={() => router.push("/")}> Sign In</span>
        </LinkText>
      </Card>
    </PageWrapper>
  );
}
