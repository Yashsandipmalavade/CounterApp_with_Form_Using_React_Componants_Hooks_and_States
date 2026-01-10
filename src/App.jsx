import { useMemo, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './Components/Counter'
import Form from './Components/Form/Form'
import { useTheme } from './ContextApi/Contextapi.jsx'
import { useAuth } from './ContextApi/AuthContext.jsx'

function App() {
  const [count, setCount] = useState(0)
  const {theme,combohanle,btnname}=useTheme()
  const {user,login,logout}=useAuth()
  const [value,setvalue]=useState(6)
  const loginfun=()=>{
    login("Yash")
  }
  const logoutfun=()=>{
    logout()
  }
  console.log(user)
  console.log(theme)

  const ans=useMemo(()=>{
    console.log("usememo")
      return value*value;
    
  },[value])
  //by using these only once ans is called and if we change the value or anything it will render again
  // otherwise it will not render

  const normal=value*2;
  console.log(normal)//these will call again and again  and print value*2
  return (
    <>
      <div style={{color:theme=="light"?'black':"white",backgroundColor:theme=="light"?'white':"black"}}>
        <button onClick={combohanle}>{btnname}</button>
        <button onClick={loginfun}>Login</button>
        <button onClick={logoutfun}>Logout</button>
        <p>{ans}</p>
        <Counter/>
        <Form/>
      </div>
    </>
  )
}

export default App
