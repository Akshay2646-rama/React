import { Routes,Route  } from 'react-router'
import { Hompage } from './pages/HomePage'
import './App.css'

function App() {

  return (
    <Routes>
      <Route index element={<Hompage/>} />
      <Route path='checkout' element={<div>Test checkout Page</div>} />
    </Routes>
  )
}

export default App
