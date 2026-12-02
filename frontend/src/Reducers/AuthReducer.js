
export const initialState = JSON.parse(
  localStorage.getItem("user") || "null"
);

export function AuthReducer(state, action) {
  switch (action.type) {
    case "SAVE":
      localStorage.setItem("user", JSON.stringify(action.payload));
      return action.payload;

    case "LOGOUT":
      localStorage.removeItem("user");
      return null;

    default:
      return state;
  }
}
