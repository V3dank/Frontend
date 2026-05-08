import React, { useState } from "react";
import "./App.css"; 




function App() {
  
  const [message, setMessage] = useState("");



  const handleClick = () => {
    setMessage("Hello! You clicked the button.");
  };

  return (
    <div className="App">
      { }
      <header className="App-header">
        <h1>Campus Notification App</h1>
      </header>

      { }
      <main className="App-main">
        <h2>Welcome!</h2>
        <p>This is a Campus Notification Application</p>

        { }
        <button onClick={handleClick}>limit</button>
        <button onClick={handleClick}>page</button>
        <button onClick={handleClick}>Notification_type</button>

        { }
        {message && <p className="message">{message}</p>}
      </main>

      { }
      <footer className="App-footer">
        &copy; 
      </footer>
    </div>
  );
}

export default App;
