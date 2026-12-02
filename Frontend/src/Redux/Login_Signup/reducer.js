import {
  GET_AUTH_FAILURE,
  GET_AUTH_REQUEST,
  GET_AUTH_SUCCESS,
  LOGOUT_SUCCESS,
} from "./actionType";

const storedUser = localStorage.getItem("user");

const initialState = {
  isLoading: false,
  isAuth: false,
  token: localStorage.getItem("token") || undefined,
  user: storedUser ? JSON.parse(storedUser) : undefined,
  isError: false,
};

export const reducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case GET_AUTH_REQUEST:
      return {
        ...state,
        isLoading: true,
        isAuth: false,
        isError: false,
      };
    case GET_AUTH_SUCCESS:
      localStorage.setItem("token", payload.token);
      localStorage.setItem("user", JSON.stringify(payload.user));
      return {
        ...state,
        isLoading: false,
        token: payload.token,
        user: payload.user,
        isAuth: true,
        isError: false,
      };
    case GET_AUTH_FAILURE:
      return {
        ...state,
        isLoading: false,
        token: "",
        isAuth: false,
        isError: true,
      };
    case LOGOUT_SUCCESS:
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      return {
        ...state,
        isLoading: false,
        token: undefined,
        user: undefined,
        isAuth: false,
        isError: false,
      };
    default:
      return state;
  }
};
