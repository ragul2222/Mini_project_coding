import { useState } from 'react'
import reactLogo from './assets/react.svg'

import './App.css'

function MyForm() {
    function handleSubmit(event) {
        event.preventDefault();
    }   
    function handleEmailChange(event) {
        setEmail(event.target.value);
    }   
    function handlePasswordChange(event) {
        setPassword(event.target.value);
    }
    
  return (
    <form>
      <label>Enter your email:
        <input type="email" />
      </label>
      <label>Enter your password:
        <input type="password" />
      </label>
      <button type="submit">Submit</button>
    </form>
  )
}

createRoot(document.getElementById('root')).render(
  <MyForm />
);

export default App
