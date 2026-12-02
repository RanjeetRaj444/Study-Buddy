import {
	Modal,
	ModalOverlay,
	ModalContent,
	ModalCloseButton,
	useDisclosure,
} from "@chakra-ui/react";
import React from "react";
import LoginSignupBanner from "../Components/Login&Signup/LoginSignupBanner";

import { styled } from "styled-components";
import SignupForm from "../Components/Login&Signup/SignupForm";

const SignupModal = ({setLoginOpen, signupOpen, setSignupOpen }) => {
	const { isOpen, onOpen, onClose } = useDisclosure();
	
	return (
		<DIV>
			<Modal isCentered isOpen={signupOpen} onClose={onClose} size={{ base: "full", md: "2xl" }}>
				<ModalOverlay bg="rgba(20,20,43,0.45)" backdropFilter="blur(6px)" />
				<ModalContent
					borderRadius={{ base: 0, md: "22px" }}
					overflow="hidden"
					display="flex"
					flexDirection={{ base: "column", md: "row" }}
					maxW={{ base: "100%", md: "820px" }}
				>
					<ModalCloseButton zIndex={2} onClick={() => setSignupOpen(false)} />
					<LoginSignupBanner />
					<SignupForm setSignupOpen={setSignupOpen}/>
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

export default SignupModal;
