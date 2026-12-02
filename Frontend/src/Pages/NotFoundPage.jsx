import React from "react";
import { Heading, Text, Button } from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { styled } from "styled-components";
import { MdSearchOff } from "react-icons/md";

const NotFoundPage = () => (
  <DIV>
    <MdSearchOff size={64} className="icon" />
    <Heading fontSize="1.8rem" mb={2}>
      Page not found
    </Heading>
    <Text color="gray.500" mb={6}>
      The page you're looking for doesn't exist or may have moved.
    </Text>
    <Link to="/">
      <Button colorScheme="blue">Back to home</Button>
    </Link>
  </DIV>
);

const DIV = styled.div`
  min-height: 60vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: var(--space-6);

  .icon {
    color: var(--color-primary);
    margin-bottom: var(--space-4);
  }
`;

export default NotFoundPage;
