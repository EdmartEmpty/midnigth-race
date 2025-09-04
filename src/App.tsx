import { Route, Routes } from "react-router";

import MainMenu from './components/MainMenu/MainMenu';
import HomePage from './components/HomePage/HomePage';
import DriftPage from './components/DriftPage/DriftPage'
import ForzaPage from './components/ForzaPage/ForzaPage';
import TimeAttackPage from './components/TimeAttackPage/TimeAttackPage';


function App() {

  return (
    <Routes>
      <Route element={<MainMenu />} >
        <Route path="/" element={<HomePage />} />
        <Route path="/drift" element={<DriftPage />} />
        <Route path="/forza" element={<ForzaPage />} />
        <Route path="/timeattack" element={<TimeAttackPage />} />
      </Route>



    </Routes>
  )
}

export default App
