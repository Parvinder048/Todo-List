import React from 'react'
import Todolist from './Todofile/Todolist'
import Todoitem from './Todofile/Todoitem'

export const App = () => {
  return (
    <div style={{
      height:"100vh",
      width:"100vw",
      backgroundColor:"lightskyblue",
    }}>
      <Todolist/>

    </div>
  )
}
export default App
