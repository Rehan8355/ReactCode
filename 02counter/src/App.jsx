import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [Counter, setCounter] = useState(15);

  const addValue = () => {
    setCounter(Counter + 1);
  }

  const subtractValue = () => {
    if (Counter > 0) {
      setCounter(Counter - 1);
    }
  }

  return (
    <>
      <h1>Counter App</h1>
      <h2>Counter Value: {Counter}</h2>
      <button onClick={addValue}>Add value {Counter}</button>
      <br />
      <button onClick={subtractValue} disabled={Counter === 0}>
        Subtract value {Counter}
      </button>
    </>
  )
}

export default App