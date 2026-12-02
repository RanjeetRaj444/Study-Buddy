import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Navigate } from "react-router-dom";
import { Button, Input, FormControl, FormLabel, useToast, Text } from "@chakra-ui/react";
import styled from "styled-components";
import logo from "../../Assets/studybuddy_logo.png";
import { login } from "../../Redux/Login_Signup/action";

export default function AdminLogin() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const toast = useToast({ position: "top" });
  const token = useSelector((store) => store.auth.token);
  const user = useSelector((store) => store.auth.user);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Already signed in as an admin: skip straight past the login form.
  if (token !== undefined && user?.role === "admin") {
    return <Navigate to="/admin/dashboard" replace />;
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Enter both email and password.");
      return;
    }
    setSubmitting(true);
    dispatch(login({ email, password }, toast))
      .then((data) => {
        if (data.user.role !== "admin") {
          setError("This account does not have admin access.");
          return;
        }
        navigate("/admin/dashboard");
      })
      .catch(() => {
        setError("Invalid email or password.");
      })
      .finally(() => setSubmitting(false));
  }

  return (
    <Wrap>
      <form className="card" onSubmit={handleSubmit}>
        <img src={logo} alt="Study Buddy" className="logo" />
        <h1>Admin Login</h1>
        <p className="sub">Restricted access — StudyBuddy staff only.</p>

        <FormControl>
          <FormLabel fontSize="sm">Email</FormLabel>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@studybuddy.com"
            autoFocus
          />
        </FormControl>
        <FormControl mt={3}>
          <FormLabel fontSize="sm">Password</FormLabel>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
        </FormControl>

        {error && (
          <Text color="red.400" fontSize="sm" mt={2}>
            {error}
          </Text>
        )}

        <Button colorScheme="blue" type="submit" isLoading={submitting} mt={5} width="100%">
          Log in
        </Button>

        <p className="note">
          No admin account should ever be created by signing up on the main site — admin access is
          granted only by an existing admin, from the Users panel.
        </p>
      </form>
    </Wrap>
  );
}

const Wrap = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-bg);
  padding: 20px;

  .card {
    width: 100%;
    max-width: 380px;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    padding: 36px 32px;
    box-shadow: var(--shadow-md);
    text-align: center;
  }
  .logo {
    width: 44px;
    height: 44px;
    border-radius: 10px;
    object-fit: cover;
    margin: 0 auto 14px;
  }
  h1 {
    font-size: 1.4rem;
    font-weight: 800;
    color: var(--color-text);
    font-family: var(--font-heading);
  }
  .sub {
    font-size: 0.85rem;
    color: var(--color-muted);
    margin-bottom: 22px;
  }
  .note {
    font-size: 0.72rem;
    color: var(--color-muted);
    margin-top: 18px;
    line-height: 1.4;
  }
`;
