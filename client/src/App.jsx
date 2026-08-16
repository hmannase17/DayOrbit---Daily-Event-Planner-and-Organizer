import { useState } from 'react'
import './App.css'
import './components/Header/Header.css'
import { Header } from './components/Header/Header'
import { Tasks } from './components/Tasks/Tasks'
import { Streak } from './components/Streak/Streak'
import { Heatmap } from './components/Heatmap/Heatmap'
import { Calendar } from './components/Calendar/Calendar'

function App() {
  return (
    <>
    <Header />

    <div className="middle">
      <div className='left'>
        <Tasks />
      </div>

      <div className='right'>
        <div className="dummyDiv"></div>
        <Streak />
        <Heatmap />
        <Calendar />
      </div>
    </div>
    </>
  )
}

export default App
