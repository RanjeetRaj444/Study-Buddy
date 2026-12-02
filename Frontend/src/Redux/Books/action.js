import { DATA_ERROR, DATA_SUCCESS, DATA_REQUEST } from "./actionType";
import api from "../../utils/api";

export const newGetAllBooks = (subject) => (dispatch) => {
  dispatch({ type: DATA_REQUEST });
  api
    .get(`/books/${subject}`)
    .then((data) => {
      dispatch({ type: DATA_SUCCESS, payload: data.data });
    })
    .catch((err) => {
      dispatch({ type: DATA_ERROR });
      console.log(err);
    });
};
export const newGetOneBooks = (subject, id) => (dispatch) => {
  dispatch({ type: DATA_REQUEST });
  api
    .get(`/books/${subject}/${id}`)
    .then((data) => {
      dispatch({ type: DATA_SUCCESS, payload: data.data });
    })
    .catch((err) => {
      dispatch({ type: DATA_ERROR });
      console.log(err);
    });
};
