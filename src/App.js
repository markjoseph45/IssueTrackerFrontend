import './App.css';
import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import ListIssues from './Components/IssueTracker/ListIssues';
import CreateIssue from './Components/IssueTracker/CreateIssue';
import ShowIssue from './Components/IssueTracker/ShowIssue';
import UpdateIssue from './Components/IssueTracker/UpdateIssue';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ListIssues />} />
        <Route path="/createIssue" element={<CreateIssue />} />
        <Route path="/showIssue/:id" element={<ShowIssue />} />
        <Route path="/updateIssue/:id" element={<UpdateIssue />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
