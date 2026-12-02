import api from "../../utils/api";
import {
  GET_AUTH_FAILURE,
  GET_AUTH_REQUEST,
  GET_AUTH_SUCCESS,
} from "./actionType";

function showAuthToast(toast, options) {
  if (toast.isActive("auth-toast")) {
    toast.update("auth-toast", options);
  } else {
    toast({ id: "auth-toast", ...options });
  }
}

export const login = (userData, toast) => (dispatch) => {
  dispatch({ type: GET_AUTH_REQUEST });
  return api
    .post("/user/login", userData)
    .then((res) => {
      dispatch({ type: GET_AUTH_SUCCESS, payload: res.data });
      showAuthToast(toast, {
        title: "Logged in.",
        description: `Welcome back, ${res.data.user.username}!`,
        status: "success",
        duration: 5000,
        isClosable: true,
      });
      return res.data;
    })
    .catch((err) => {
      const message = err.response?.data?.message || "Something went wrong.";
      dispatch({ type: GET_AUTH_FAILURE, payload: message });
      showAuthToast(toast, {
        title: "Login failed.",
        description: message,
        status: "error",
        duration: 5000,
        isClosable: true,
      });
      throw err;
    });
};
