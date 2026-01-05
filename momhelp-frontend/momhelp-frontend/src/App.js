// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import './App.css';
// import { Container } from 'react-bootstrap';

// import Navbar from './components/layout/Navbar';
// import Dashboard from './components/dashboard/Dashboard';
// import VegetableList from './components/vegetable/VegetableList';

// function App() {
//   return (
//     <Router>
//       <div className="App">
//         <Navbar />
//         <main className="py-3">
//           <Routes>
//             <Route path="/" element={<Dashboard />} />
//             <Route path="/vegetables" element={<VegetableList />} />
//             <Route path="/view-vegetables" element={<VegetableList />} />
//             <Route path="/spoiled" element={
//               <Container className="py-4">
//                 <h2>Spoiled Vegetables Module</h2>
//                 <p className="text-muted">This module will be implemented soon</p>
//               </Container>
//             } />
//           </Routes>
//         </main>
//       </div>
//     </Router>
//   );
// }

// export default App;







import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import Navbar from './components/layout/Navbar';
import Dashboard from './components/dashboard/Dashboard';
import VegetableList from './components/vegetable/VegetableList';
import ChooseMeMain from './components/choose-me/ChooseMeMain';
import AutoSuggest from './components/auto-suggest/AutoSuggest';
import SpoiledVegetables from './components/spoiled/SpoiledVegetables';
import LetsUse from './components/lets-use/LetsUse';




function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main className="py-3">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/vegetables" element={<VegetableList />} />
            <Route path="/view-vegetables" element={<VegetableList />} />
            <Route path="/choose-me" element={<ChooseMeMain />} />
            {/* <Route path="/spoiled" element={
              <div className="container py-4">
                <h2>Spoiled Vegetables Module</h2>
                <p className="text-muted">This module will be implemented soon</p>
              </div>
            } /> */}

            <Route path="/auto-suggest" element={<AutoSuggest />} />
           <Route path="/spoiled" element={<SpoiledVegetables />} />
           <Route path="/lets-use" element={<LetsUse />} />


          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;