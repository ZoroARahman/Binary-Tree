import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import BinaryNode from './BinaryNode'

function App() {
  const tree = {
    value: 10,
    left: {
      value: 5,
      left: { value: 2, left: null, right: null },
      right: { value: 7, left: null, right: null }
    },
    right: {
      value: 15,
      left: { value: 12, left: null, right: null },
      right: { value: 20, left: null, right: null }
    }
  };

  return (
    <div>
      <h1>Simple Binary Tree</h1>
      <BinaryNode node={tree} />
    </div>
  );
}

export default App;