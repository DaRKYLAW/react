import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Todo1 from './components/pages/todo1'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Todo1 />
  </StrictMode>,

)
