import React from 'react';
import ReactDOM from 'react-dom/client';
import './App.css';
import BahamutNavbar from './component/nativebar';

function App() {
  return (
    <div className="App">
      <BahamutNavbar />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

export default App;