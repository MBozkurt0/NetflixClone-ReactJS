import { api } from "../../Utils/api";
import { actionsType } from "./actionsType";

const addToList = (movie, isAdd) => (dispacth) => {
  const body = {
    media_type: "movie",
    media_id: movie.id,
    watchlist: isAdd,
  };
  api
    .post(`account/22369158/watchlist`, body)
    .then(() =>
      isAdd
        ? dispacth({ type: actionsType.ADD_LINK, payload: movie })
        : dispacth({ type: actionsType.REMOVE_LINK, payload: movie })
    )
    .catch((err) => console.log(err.message));
};

const getToList = () => (dispatch) => {
  dispatch({ type: actionsType.LOADING });
  api
    .get("/account/22369158/watchlist/movies")
    .then((res) =>
      dispatch({ type: actionsType.SUCCESS, payload: res.data.results })
    )
    .catch((err) =>
      dispatch({ type: actionsType.ERROR, payload: err.message })
    );
};

export { addToList, getToList };
