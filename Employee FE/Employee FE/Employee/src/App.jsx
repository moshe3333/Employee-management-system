// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AddEmp from '../Components/AddEmp';
import ViewEmp from '../Components/ViewEmp';
import UpdateEmp from '../Components/UpdateEmp';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AddEmp />} />
        <Route path="/view" element={<ViewEmp />} />
        <Route path="/update/:id" element={<UpdateEmp />} />
      </Routes>
    </Router>
  );
};

export default App;
