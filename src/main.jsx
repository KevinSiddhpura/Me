import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import './sass/style.scss'


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

const pieceEmoji = String.fromCodePoint(0x2764);

const logStyle = [
    `color: #9EE21D`,
    "font-size: 3em",
    "font-weight: 300",
    "padding: 100px 0px 100px 0px",
].join(";");

console.log(
    `%c © ${new Date().getFullYear()} KevinSidd ${pieceEmoji}`,
    logStyle
);