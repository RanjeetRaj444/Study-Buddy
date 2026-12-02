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
import { styled } from "styled-components";
import { login } from "../../Redux/Login_Signup/action";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import SignupModal from "../../Pages/SignupModal";
import Loading from "../Loading";

let initialState = {
  email: "",
  password: "",
};

const reducer = (state, action) => {
  const { type, payload } = action;
  switch (type) {
    case "email": {
      return {
        ...state,
        email: payload,
      };
    }
    case "password": {
      return {
        ...state,
        password: payload,
      };
    }
    case "reset": {
      return initialState;
    }

    default:
      return state;
  }
};

const LoginForm = ({ onClose }) => {
  const toast = useToast({ position: "top" });
  const [state, dispatch] = useReducer(reducer, initialState);
  const dispatcher = useDispatch();
  const navigate = useNavigate();
  const [signupOpen, setSignupOpen] = useState(false);
  const isLogedIn = useSelector((state) => state.auth.isLoading);
  const handleChange = (e) => {
    dispatch({ type: e.target.name, payload: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatcher(login(state, toast))
      .then((data) => {
        if (onClose) onClose(false);
        if (data?.user?.role === "admin") {
          navigate("/admin/dashboard");
        }
      })
      .catch(() => {});
    dispatch({ type: "reset" });
  };
  return (
    <DIV>
      {isLogedIn ? (
        <Loading />
      ) : (
        <div className="main-container-login-form">
          <div className="formSec">
            <form onSubmit={handleSubmit}>
              <FormControl isRequired>
                <FormLabel fontSize={"sm"} color={"#718096"}>
                  EMAIL
                </FormLabel>
                <input
                  type="email"
                  name="email"
                  required
                  value={state.email}
                  onChange={handleChange}
                />
              </FormControl>
              <FormControl isRequired>
                <FormLabel fontSize={"sm"} color={"#718096"}>
                  PASSWORD
                </FormLabel>
                <input
                  type="password"
                  name="password"
                  value={state.password}
                  onChange={handleChange}
                />
              </FormControl>
              <div className="policyText">
                <Text>By tapping Log in, you accept StudyBuddy's</Text>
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
                Log in
              </Button>
              <div className="bottomText">
                <Text>Remember to log out on shared devices</Text>
                <Text>Forgot?</Text>
              </div>
            </form>
          </div>
          <div className="bottomSec">
            <Text>New to StudyBuddy?</Text>
            <Text
              onClick={() => {
                setSignupOpen(true);
              }}
            >
              Create an account
            </Text>
            <SignupModal
              signupOpen={signupOpen}
              setSignupOpen={setSignupOpen}
            />
          </div>
        </div>
      )}
    </DIV>
  );
};

const DIV = styled.div`
  flex: 1 1 320px;
  padding: var(--space-6) var(--space-5);
  max-height: 85vh;
  overflow-y: auto;

  .main-container-login-form {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .topSec {
    width: 100%;
    display: flex;
  }

  .formSec {
    width: 100%;
  }
  .formSec input {
    width: 100%;
    border: 1.5px solid var(--color-border);
    border-radius: var(--radius-sm);
    height: 48px;
    outline: none;
    font-size: 16px;
    padding: 0 var(--space-3);
    margin: 5px 0px;
    transition: border-color 0.15s ease;
  }
  .formSec input:focus {
    border-color: var(--color-primary);
  }
  .policyText {
    width: 74.5%;
    display: flex;
    margin: 25px auto;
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

export default LoginForm;
