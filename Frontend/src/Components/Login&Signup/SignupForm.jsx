import {
  Button,
  Center,
  FormControl,
  FormLabel,
  Input,
  Text,
  useToast,
} from "@chakra-ui/react";
import { useReducer, useState } from "react";
import { useNavigate } from "react-router-dom";
import { styled } from "styled-components";
import api from "../../utils/api";
import LoginModal from "../../Pages/LoginModal";

let initialState = {
  birthday: "",
  email: "",
  username: "",
  password: "",
  address: "",
  mob: "",
};

const reducer = (state, action) => {
  const { type, payload } = action;
  switch (type) {
    case "birthday": {
      return {
        ...state,
        birthday: payload,
      };
    }
    case "email": {
      return {
        ...state,
        email: payload,
      };
    }
    case "username": {
      return {
        ...state,
        username: payload,
      };
    }
    case "password": {
      return {
        ...state,
        password: payload,
      };
    }
    case "address": {
      return {
        ...state,
        address: payload,
      };
    }
    case "mob": {
      return {
        ...state,
        mob: payload,
      };
    }
    case "reset": {
      return initialState;
    }

    default:
      return state;
  }
};

const SignupForm = ({ setSignupOpen }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const navigate = useNavigate();
  const toast = useToast({ position: "top" });
  const handleChange = (e) => {
    dispatch({ type: e.target.name, payload: e.target.value });
  };
  const [loginOpen, setLoginOpen] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      username: state.username,
      email: state.email,
      password: state.password,
      DOB: state.birthday,
      address: state.address,
      mob: state.mob,
    };
    const showToast = (options) => {
      if (toast.isActive("signup-toast")) {
        toast.update("signup-toast", options);
      } else {
        toast({ id: "signup-toast", ...options });
      }
    };
    api
      .post("/user/register", payload)
      .then(() => {
        showToast({
          title: "Account created.",
          description: "We've created your account for you.",
          status: "success",
          duration: 6000,
          isClosable: true,
        });
        setLoginOpen(true);
        setSignupOpen(false);
        navigate("/");
      })
      .catch((error) => {
        showToast({
          title: "Error while creating account.",
          description: `${
            error.response?.data?.message || "Something went wrong."
          } please try another username or email.`,
          status: "error",
          duration: 6000,
          isClosable: true,
        });
      });
    dispatch({ type: "reset" });
  };
  return (
    <DIV>
      <div className="formSec">
        <form onSubmit={handleSubmit}>
          <FormControl isRequired>
            <FormLabel fontSize={"sm"} color={"#718096"}>
              BIRTHDAY
            </FormLabel>
            <input
              type="date"
              name="birthday"
              value={state.birthday}
              onChange={handleChange}
            />
          </FormControl>
          <FormControl isRequired>
            <FormLabel fontSize={"sm"} color={"#718096"}>
              EMAIL
            </FormLabel>
            <input
              type="email"
              placeholder="user@studybuddy.com"
              name="email"
              required
              value={state.email}
              onChange={handleChange}
            />
          </FormControl>
          <FormControl isRequired>
            <FormLabel fontSize={"sm"} color={"#718096"}>
              USERNAME
            </FormLabel>
            <input
              placeholder="john123"
              name="username"
              value={state.username}
              onChange={handleChange}
            />
          </FormControl>
          <FormControl isRequired>
            <FormLabel fontSize={"sm"} color={"#718096"}>
              ADDRESS
            </FormLabel>
            <input
              placeholder="123 Main Street, City"
              name="address"
              value={state.address}
              onChange={handleChange}
            />
          </FormControl>
          <FormControl isRequired>
            <FormLabel fontSize={"sm"} color={"#718096"}>
              MOBILE NUMBER
            </FormLabel>
            <input
              type="tel"
              placeholder="9876543210"
              name="mob"
              required
              pattern="[0-9]{10}"
              title="Enter a 10-digit mobile number"
              value={state.mob}
              onChange={handleChange}
            />
          </FormControl>
          <FormControl isRequired>
            <FormLabel fontSize={"sm"} color={"#718096"}>
              PASSWORD
            </FormLabel>
            <input
              type="password"
              placeholder="*******"
              name="password"
              required
              minLength={6}
              title="Password must be at least 6 characters"
              value={state.password}
              onChange={handleChange}
            />
          </FormControl>
          <div className="policyText">
            <Text>By tapping Sign up, you accept StudyBuddy's</Text>
            <Text>Terms of Service</Text>
            <Text>and</Text>
            <Text>Privacy Policy</Text>
          </div>
          <Button
            type="submit"
            width={"100%"}
            height={"56px"}
            borderRadius="10px"
            size={"lg"}
            fontWeight={"bold"}
            color={"white"}
            bg={"#4d4dec"}
            _hover={{ bg: "#2b2bf6" }}
          >
            Sign up
          </Button>
        </form>
      </div>
      <div className="bottomSec">
        <Text>Already have an account?</Text>
        <Button
          onClick={() => {
            setLoginOpen(true);
          }}
        >
          Login
        </Button>
        <LoginModal loginOpen={loginOpen} setLoginOpen={setLoginOpen} />
      </div>
    </DIV>
  );
};

const DIV = styled.div`
  flex: 1 1 320px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--space-6) var(--space-5);
  max-height: 85vh;
  overflow-y: auto;

  .topSec {
    width: 100%;
    display: flex;
  }

  .formSec {
    width: 100%;
  }
  .formSec input {
    width: 100%;
    border-radius: var(--radius-sm);
    border: 1.5px solid var(--color-border);
    outline: none;
    height: 48px;
    font-size: 16px;
    padding: 0px 12px;
    margin-bottom: 20px;
    transition: border-color 0.15s ease;
  }
  .formSec input:focus {
    border-color: var(--color-primary);
  }
  .policyText {
    width: 82%;
    display: flex;
    margin: 0px auto 25px auto;
    justify-content: space-between;
    font-size: 13.5px;
    color: #718096;
  }
  .policyText > :nth-last-child(1) {
    font-weight: bold;
    color: #4a5568;
  }
  .policyText > :nth-child(2) {
    font-weight: bold;
    color: #4a5568;
  }
  .bottomText {
    margin: 5px 0px;
    display: flex;
    justify-content: space-between;
  }
  .bottomText > :first-child {
    color: #718096;
    font-size: 13.5px;
  }
  .bottomText > :last-child {
    color: #38b2ac;
    font-weight: bold;
    font-size: 15px;
  }
  .bottomText > :last-child:hover {
    cursor: pointer;
    color: #f2c935;
  }
  .bottomSec {
    border: 2px solid #718096;
    width: 80%;
    height: 45px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 3px;
    margin: 20px 0px;
  }
  .bottomSec > :last-child {
    color: #38b2ac;
    font-weight: bold;
  }
  .bottomSec > :last-child:hover {
    cursor: pointer;
    color: #f2c935;
  }
`;

export default SignupForm;
