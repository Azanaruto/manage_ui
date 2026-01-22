import { createContext, useState, type ReactNode } from "react";

interface ThemeProps {
  istheme:boolean;
  handleChange : (chc:boolean)=>void;
}
interface ThemeProviderProps {
  children:ReactNode
}
export const Theme = createContext<ThemeProps>({
  istheme:false,
  handleChange:()=> {}
})


const ThemeProvider =  ({children}:ThemeProviderProps) => {
  const [istheme,setIstheme] = useState<boolean>(false)
  const handleChange = (chc:boolean)=> {
   setIstheme(chc)
  }
  return (
  <Theme.Provider value={{istheme,handleChange}}>
    {children}
  </Theme.Provider>
)
}

export default ThemeProvider