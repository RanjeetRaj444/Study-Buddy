import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";
import logo from "../Assets/studybuddy_logo.png";
import { BsLayoutTextSidebar } from "react-icons/bs";
import { FiSun, FiMoon } from "react-icons/fi";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverBody,
  PopoverArrow,
  PopoverCloseButton,
  Button,
  Text,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  useDisclosure,
  useColorMode,
  IconButton,
} from "@chakra-ui/react";
import LoginModal from "../Pages/LoginModal";
import SignupModal from "../Pages/SignupModal";
import { useSelector } from "react-redux";
import Profile from "./Profile";
import SearchBar from "./SearchBar";

const subjects = [
  "Exams",
  "Arts and Humanities",
  "Languages",
  "Math",
  {
    label: "Science",
    sub: [
      { label: "Physics", key: "physics" },
      { label: "Chemistry", key: "chemistry" },
      { label: "Biology", key: "biology" },
      "Computer Science",
      "Other",
    ],
  },
  "Social Science",
  "Other",
];

function SubjectsPopover({ isDrawer }) {
  const navigate = useNavigate();
  return (
    <Popover placement="bottom-start" trigger="hover">
      <PopoverTrigger>
        <Text className="links" tabIndex={0} style={{ cursor: "pointer" }}>
          Subjects
        </Text>
      </PopoverTrigger>
      <PopoverContent>
        <PopoverArrow />
        <PopoverCloseButton />
        <PopoverBody>
          <div className={isDrawer ? "drawer" : "drawer"}>
            {subjects.map((item, idx) =>
              typeof item === "string" ? (
                <Text className="option" key={item}>
                  {item}
                </Text>
              ) : (
                <Popover
                  trigger="hover"
                  placement="right-start"
                  key={item.label}
                >
                  <PopoverTrigger>
                    <Text
                      className="option"
                      tabIndex={0}
                      style={{ cursor: "pointer" }}
                    >
                      {item.label}
                    </Text>
                  </PopoverTrigger>
                  <PopoverContent>
                    <PopoverArrow />
                    <PopoverCloseButton />
                    <PopoverBody>
                      <div className="drawer">
                        {item.sub.map((sub) =>
                          typeof sub === "string" ? (
                            <Text className="option" key={sub}>
                              {sub}
                            </Text>
                          ) : (
                            <Text
                              className="option"
                              tabIndex={0}
                              style={{ cursor: "pointer" }}
                              key={sub.key}
                              onClick={() => navigate(`/browse?subject=${sub.key}`)}
                            >
                              {sub.label}
                            </Text>
                          )
                        )}
                      </div>
                    </PopoverBody>
                  </PopoverContent>
                </Popover>
              )
            )}
          </div>
        </PopoverBody>
      </PopoverContent>
    </Popover>
  );
}

function NavigationLinks({ isDrawer }) {
  return (
    <div className={isDrawer ? "navigate" : "navigate"}>
      <Link className="links" to="/">
        Home
      </Link>
      <Link className="links" to="/browse">
        Browse
      </Link>
      <SubjectsPopover isDrawer={isDrawer} />
      <Link className="links" to="/explanations">
        Expert solutions
      </Link>
      <Link className="links" to="/leaderboard">
        Leaderboard
      </Link>
    </div>
  );
}

function DarkModeToggle() {
  const { colorMode, toggleColorMode } = useColorMode();
  return (
    <IconButton
      aria-label="Toggle dark mode"
      icon={colorMode === "light" ? <FiMoon /> : <FiSun />}
      onClick={toggleColorMode}
      variant="ghost"
      size="sm"
      fontSize="1.1rem"
    />
  );
}

function AuthButtons({ setLoginOpen, setSignupOpen, isDrawer }) {
  return (
    <div className="navButton">
      <DarkModeToggle />
      <Button
        colorScheme="blue"
        onClick={() => {
          setLoginOpen(true);
          setSignupOpen && setSignupOpen(false);
        }}
      >
        Login
      </Button>
      <Button
        colorScheme="yellow"
        className="signup_btn"
        onClick={() => {
          setSignupOpen(true);
          setLoginOpen && setLoginOpen(false);
        }}
      >
        Signup
      </Button>
    </div>
  );
}

const Navbar = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const token = useSelector((store) => store.auth.token);

  const [loginOpen, setLoginOpen] = useState(false);
  const [signupOpen, setSignupOpen] = useState(false);

  return (
    <DIV className="navbar">
      <Drawer isOpen={isOpen} placement="left" onClose={onClose}>
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />
          <DrawerHeader>Menu</DrawerHeader>
          <DrawerBody display={"flex"} flexDirection={"column"} gap={"20px"}>
            <div className="Logo">
              <img src={logo} alt="images" />
            </div>
            <NavigationLinks isDrawer />
            {token === undefined ? (
              <AuthButtons
                setLoginOpen={setLoginOpen}
                setSignupOpen={setSignupOpen}
                isDrawer
              />
            ) : (
              <div className="navButton">
                <DarkModeToggle />
                <Profile />
              </div>
            )}
          </DrawerBody>
        </DrawerContent>
      </Drawer>

      {/* Main Navbar */}
      <div className="left">
        <div className="Logo">
          <img src={logo} alt="images" />
        </div>
        <Button className="hambergerButton" colorScheme="blue" onClick={onOpen}>
          <BsLayoutTextSidebar />
        </Button>
        <NavigationLinks />
      </div>
      <div className="searchBox">
        <SearchBar height="42px" />
      </div>
      {token === undefined ? (
        <AuthButtons
          setLoginOpen={setLoginOpen}
          setSignupOpen={setSignupOpen}
        />
      ) : (
        <div className="navButton">
          <DarkModeToggle />
          <Profile />
        </div>
      )}
      <LoginModal loginOpen={loginOpen} setLoginOpen={setLoginOpen} />
      <SignupModal signupOpen={signupOpen} setSignupOpen={setSignupOpen} />
    </DIV>
  );
};

const DIV = styled.div`
  display: flex;
  box-shadow: var(--shadow-sm);
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0px;
  z-index: 10;
  background-color: var(--color-surface);
  padding: 0.6rem 1.25rem;
  gap: 16px;

  .left {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    gap: 24px;
  }
  .Logo img {
    height: 36px;
    width: auto;
  }
  .navButton {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .navButton button {
    border-radius: var(--radius-sm);
  }
  .navigate {
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 600;
    font-size: 0.95rem;
  }
  .searchBox {
    flex: 1 1 320px;
    min-width: 0;
    max-width: 480px;
  }
  .option {
    padding: 10px;
    border-radius: var(--radius-sm);
    transition: background-color 0.15s ease;
  }
  .links {
    padding: 10px;
    border-radius: var(--radius-sm);
    transition: background-color 0.15s ease, color 0.15s ease;
  }
  .links:hover {
    color: #fff;
    background-color: var(--color-primary);
  }
  .option:hover {
    background-color: var(--color-primary-light);
  }
  .hambergerButton {
    display: none;
  }

  @media only screen and (max-width: 1100px) {
    .navigate {
      font-size: 0.85rem;
      gap: 4px;
    }
  }
  @media only screen and (max-width: 1024px) {
    .signup_btn {
      display: none;
    }
    .searchBox {
      flex-basis: 220px;
    }
  }
  @media only screen and (max-width: 768px) {
    padding: 0.5rem 0.75rem;
    .hambergerButton {
      display: inline-flex;
    }
    .Logo,
    .navigate {
      display: none;
    }
    .searchBox {
      flex: 1 1 auto;
      max-width: none;
    }
  }
  @media only screen and (max-width: 420px) {
    .searchBox input::placeholder {
      font-size: 0.8rem;
    }
  }
`;

export default Navbar;
