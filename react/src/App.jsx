import { useState } from 'react'
import Kepala from './komponen/head'
import Greeting from './Komponen/Distructing'
import Greeting2 from './Komponen/Props'
import Counter from './Komponen/Counter'
// import ListUser from './Komponen/ListUser'
import UseRef from './Komponen/useRef'
import BikinTimer from './Komponen/bikin-timer'
import Ngetest from './Komponen/ngetest-UseContext'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Kepala/>
      <Greeting name="apel" />
      <Greeting2 name="jaruk" />
      <Counter initialValue={10} />
      {/* <ListUser/> */}
      <UseRef/>
      <BikinTimer/>
      <Ngetest/>
    </>
  )
}

export default App
