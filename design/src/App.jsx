import { useState } from 'react'

import './App.css'
 import Home from './Home'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
          <Route path='/home' element={<Home />} />
      </Routes>
    </>
  )
}

export default App
