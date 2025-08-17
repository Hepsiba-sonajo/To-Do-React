import logo from './logo.svg';
import './App.css';
import "../src/styles/AuthForm.css";
import { BrowserRouter as Router,Routes, Route } from 'react-router-dom';
import AuthForm from './components/SignUp';
// import Header from './components/Header';
// import Footer from './components/Footer';

import TodoApp from './components/ToDo';




function App() {
  return (
    <Router>
      <div className="App">
     <div className="wrapper">
   
       <Routes>
        <Route path="/" element={<AuthForm />} />
        <Route path="/login" element={<AuthForm />} /> {/* Add this route for login */}
        <Route path="/todo" element={<TodoApp />} />
        </Routes>
       
     </div>
     </div>
     </Router>
  );
}

export default App;
