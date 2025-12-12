import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './Components/Counter'
import Form from './Components/Form/Form'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <Counter/>
        <Form/>
      </div>
    </>
  )
}

export default App
