import React from 'react';
import './App.css';
import Student from './student';
import Details from './details';

function App() {
  return (
    <div className="container">
      <h1>Student Info</h1>
      <Student />
      <Details />
    </div>
  );
}

export default App;
