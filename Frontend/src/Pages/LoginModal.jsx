import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalCloseButton,
  useDisclosure,
} from "@chakra-ui/react";
import React, { useEffect } from "react";
import LoginSignupBanner from "../Components/Login&Signup/LoginSignupBanner";

import LoginForm from "../Components/Login&Signup/LoginForm";
import { styled } from "styled-components";
import { useSelector } from "react-redux";

const LoginModal = ({ loginOpen, setLoginOpen }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const isAuth = useSelector((store) => store.auth.isAuth);
  useEffect(() => {
    if (isAuth) {
      setLoginOpen(false);
    }
  }, [isAuth]);

  return (
    <DIV>
      <Modal isCentered isOpen={loginOpen} onClose={onClose} size={{ base: "full", md: "2xl" }}>
        <ModalOverlay bg="rgba(20,20,43,0.45)" backdropFilter="blur(6px)" />
        <ModalContent
          borderRadius={{ base: 0, md: "22px" }}
          overflow="hidden"
          display="flex"
          flexDirection={{ base: "column", md: "row" }}
          maxW={{ base: "100%", md: "820px" }}
        >
          <ModalCloseButton zIndex={2} onClick={() => setLoginOpen(false)} />
          <LoginSignupBanner />
          <LoginForm onClose={setLoginOpen} />
        </ModalContent>
      </Modal>
    </DIV>
  );
};

const DIV = styled.div`
  position: fixed;
  top: -50%;
  visibility: hidden;
`;

export default LoginModal;
