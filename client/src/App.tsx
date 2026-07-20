import "../sass/index.scss"
import { FC } from "react"
import { Routes, Route } from "react-router-dom"

import MainPage from "../pages/Main.page"
import DatabasePage from "../pages/Database.page"

const App: FC = () => {
  return (
    <Routes>
      <Route path="/" index Component={MainPage}/>
      <Route path="/database" Component={DatabasePage}/>
    </Routes>
  )
}

export default App;