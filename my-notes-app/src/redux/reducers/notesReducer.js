import { ADD_NOTE, UPDATE_NOTE, DELETE_NOTE } from "../actions/noteActions";

const initialState = {
  items: [],
};

const noteReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_NOTE:
      return { ...state, items: [...state.items, action.payload] };

    case UPDATE_NOTE:
      return {
        ...state,
        items: state.items.map((note) =>
          note.id === action.payload.id
            ? { ...note, ...action.payload.updatedNote }
            : note,
        ),
      };

    case DELETE_NOTE:
      return {
        ...state,
        items: state.items.filter((note) => note.id !== action.payload),
      };

    default:
      return state;
  }
};

export default noteReducer;
