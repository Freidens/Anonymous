import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './web_pages/landing_page/Landing';
import Messaging from './web_pages/messaging_page/Messaging';

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/messaging" element={<Messaging />} />
        </Routes>
      </Router>
    </> 
  ) 
}

export default App