
import { useState, useEffect } from 'react'

function App() {
  const [message, setMessage] = useState("Connecting to backend...")

  useEffect(() => {
    fetch("http://127.0.0.1:8000/")
      .then(response => response.json())
      .then(data => {
        setMessage(data.message)
      })
      .catch(error => {
        console.error("Error:", error)
        setMessage("Could not connect to backend")
      })
  }, [])

  return (
    <div>
      <h1>CodeMatrix</h1>
      <p>AI-Powered Codebase Understanding Tool</p>
      <h3>Backend Response:</h3>
      <p>{message}</p>
    </div>
  )
}

export default App
