import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ToggleReducer from './Components/Toggle'
import MessageReducer from './Components/MessageReducer'
import FormReducer from './Components/FormReducer'
import TodoReducer from './Components/TodoReducer'
import CartReducer from './Components/CartReducer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <ToggleReducer/>
     <br />
     <MessageReducer/>
     <br />
     <FormReducer/>
     <TodoReducer/>
     <CartReducer/>

    </>
  )
}

export default App
