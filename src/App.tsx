import './App.css';
import { Route, Routes } from 'react-router-dom';
import CarAssistLanding from './components/CarAssistLanding.jsx';
function App() {
 

  return (
    <>
      <Routes>
        <Route path="/" element={<CarAssistLanding />} />
      </Routes>
    </>
  )
}

export default App
