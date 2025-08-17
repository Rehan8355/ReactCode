import { useState, useCallback, useEffect , useRef} from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [characterAllowed, setCharacterAllowed] = useState(false)
  const [password, setPassword] = useState("")
  //useref hook
  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(()=>{
    let password = ""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numberAllowed) str += "0123456789"
    if(characterAllowed) str += "!@#$%^&*()_+"
    for(let i=0;i<length;i++){
      password += str.charAt(Math.floor(Math.random()*str.length))
    }
    setPassword(password)
  },[length,numberAllowed,characterAllowed])

  const copypasswordToclipboard = () => {
    passwordRef.current.select()
    document.execCommand("copy")
  }

  // Auto-generate password when options change
  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, characterAllowed, passwordGenerator])

  return (
    <>
      <div className='w-full max-w-md shadow-md mx-auto rounded-lg px-6 py-8 my-10 text-orange-500 bg-gray-300 text-center top '>
        <h1 className='text-lg font-semibold text-blue-500 text-center'>Password Generator</h1>
        <div className='flex shadow rounded-lg overflow-hidden mb-4 bg-white'>
          <input type="text" value={password} readOnly ref={passwordRef} className='border-none outline-none w-full py-1 px-2 text-gray-700 bg-color-white-500' placeholder='password'  />
  
          <button className='bg-blue-500 text-white py-1 px-4 rounded-r-lg hover:bg-blue-600'
          onClick={copypasswordToclipboard}>
            Copy
          </button>
        </div>
        <div  className='flex text-sm gap-x-2'>
          <div  className='flex text-sm gap-x-1'>
            <input type="range" min="6" max="20" value={length} onChange={(e) => setLength(Number(e.target.value))}  />
            <label className='text-gray-500'>Length:{length}</label>
            <span className='text-gray-500'> Numbers:</span>
          </div>
          <input type="checkbox" checked={numberAllowed} onChange={(e) => setNumberAllowed(e.target.checked)} />
          <span className='text-gray-500'> Characters:</span>
          <input type="checkbox" checked={characterAllowed} onChange={(e) => setCharacterAllowed(e.target.checked)} />
        </div>
        <button onClick={passwordGenerator} className='bg-blue-500 text-white py-1 px-4 rounded-lg hover:bg-blue-600 '> Generate
        </button>
      </div>
    </>
  )
}

export default App