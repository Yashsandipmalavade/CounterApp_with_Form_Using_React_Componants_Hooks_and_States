import { createContext ,useState ,useContext, } from "react";

const ThemeContext=createContext();

export default function ThemeProvider({children}) {
    const [theme,setTheme]=useState("light")    
    const [btnname,setbtnname]=useState("Dark Mode")    


    const combohanle=()=>{
      onbtnclick();
      toggleTheme();
    }
    const onbtnclick=()=>{
        setbtnname(a=>(a=="Dark Mode"?"Light Mode":"Dark Mode"))
    }
    const toggleTheme=()=>{
        setTheme(pre=>(pre=="light"?"dark":"light"))
    }
  return (
    <ThemeContext.Provider value={{theme,combohanle,btnname}}>
        {children}
    </ThemeContext.Provider>

  )

}

export const useTheme=()=>useContext(ThemeContext);