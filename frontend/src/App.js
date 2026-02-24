import * as React from 'react'
import "bootstrap/dist/css/bootstrap.css"
import { BrowserRouter as Router , Routes, Route, Link  } from 'react-router-dom';
import Edit from "./components/Edit";
import Create from './components/Create';
import List from './components/List'

function App() {
  return (
    <div className="App">
      <Edit />
      <Create/>
      <List/>
      
    </div>
  );
}

export default App;
