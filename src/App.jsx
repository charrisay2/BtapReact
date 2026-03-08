import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Ex11 from './components/Ex11'
import Ex12 from './components/Ex12'
import Ex13 from './components/Ex13'
import Ex14 from './components/Ex14'
import Counter from './components/Counter'
import ProfileVisibility from './components/ProfileVisibility'
import UserForm from './components/UserForm'
import Tasks from "./components/01.useReduce/Tasks";
import Page from "./components/02.useContext/Page";
import CounterReRender from "./components/03.useRef/Counter";
import CounterNotReRender from "./components/03.useRef/CounterNotReRender";
import DOM_UseRef from "./components/03.useRef/DOM_UseRef";
import ScrollIntroView from "./components/03.useRef/ScrollIntroView";
import Timer from "./components/03.useRef/Timer";
import TimerUseRef from "./components/03.useRef/Timer-useRef";
import Count from "./components/04.useEffec/Count";
import FetchApi from "./components/04.useEffec/FetchApi";
import Form from "./components/04.useEffec/Form";
import Like from "./components/04.useEffec/Like";
import Quote from "./components/04.useEffec/Quote";
import ClearEffect from "./components/04.useEffec/ClearEffect";
import TypingTest from "./components/04.useEffec/TypingTest";
import TaskList from "./components/01.useReduce/childComponents/TaskList";
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <Ex11 /> */}
      {/* <Ex12 /> */}
      {/* <Ex13 /> */}
      {/* <Ex14 /> */}
      {/* <Counter /> */}
      {/* <ProfileVisibility /> */}
      {/* <UserForm/> */}
      {/* <Tasks/> */}
      {/* <Page/> */}
       {/* <CounterNotReRender />
      <CounterReRender /> */}
      {/* <Timer /> */}
      {/* <TimerUseRef/> */}
      {/* <DOM_UseRef/> */}
      {/* <ScrollIntroView/> */}
      {/* <Count/> */}
      {/* <Form/> */}
      {/* <FetchApi/> */}
      {/* <Like/> */}
      {/* <Quote/> */}
      {/* <Counter/> */}
      {/* <ClearEffect/> */}
      {/* <TypingTest/> */}
      {/* <Tasks/> */}
      {/* <Page/> */}
    </>
  )
}

export default App
