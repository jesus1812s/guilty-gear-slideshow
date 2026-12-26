import { createContext, useContext } from "react";
export const English = createContext(false);
export const useEnglish = () => useContext(English);
