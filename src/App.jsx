import { useState, useEffect } from 'react'
import './App.css'
import ProgressBar from './Component/Progress'

function App() {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setValue((val) => val+1);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app">
      <h1>Progress Bar</h1>
      <ProgressBar value={value} />
    </div>
  )
}

export default App;
