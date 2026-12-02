
import { createContext, useReducer } from "react";
import {
  AuthReducer,
  initialState
} from "../Reducers/AuthReducer";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [data, dispatch] = useReducer(
    AuthReducer,
    initialState
  );

  return (
    <AuthContext.Provider value={{ data, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
}
