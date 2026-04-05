import 'bootstrap/dist/css/bootstrap.css'
import './App.css'
import Header from './Header'
import Pricing from './Pricing'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Features from './Features'
import Enterprise from './Enterprise'
import Support from './Support'
function App() {

  return (
    <>
      <Router>
        <Header />
        <Routes>
          <Route path='/' element={<Pricing />} />
          <Route path='/features' element={<Features />} />
          <Route path='/enterprise' element={<Enterprise />} />
          <Route path='/support' element={<Support />} />
        </Routes>

      </Router>

    </>
  )
}


export default App