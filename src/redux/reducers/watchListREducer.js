const initialState = {
  isLoading: false,
  isError: null,
  list: [],
};

const watchListReducer = (state = initialState, action) => {
  switch (action.type) {
    case "LOADING":
      return {
        ...state,
        isLoading: true,
      };
    case "SUCCESS":
      return {
        ...state,
        isLoading: false,
        list: Array.isArray(action.payload) ? action.payload : [],
      };
    case "ERROR":
      return {
        ...state,
        isLoading: false,
        isError: action.payload,
      };
    case "ADD_LINK":
      return {
        ...state,
        list: [...state.list, action.payload],
      };
    case "REMOVE_LINK":
      return {
        ...state,
        list: state.list.filter((item) => item.id !== action.payload.id),
      };
    default:
      return state;
  }
};

export default watchListReducer;
