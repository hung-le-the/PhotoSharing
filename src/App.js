import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import TopBar from './components/TopBar';
import UserList from './components/UserList';
import UserDetail from './components/UserDetail';
import UserPhotos from './components/UserPhotos';
import './App.css';

function App() {
  return (
    <Router>
      <TopBar />
      <div className="app-container" style={{ display: 'flex' }}>
        <aside style={{ width: 260, borderRight: '1px solid #ddd', padding: 8 }}>
          <UserList />
        </aside>
        <main style={{ flex: 1, padding: 16 }}>
          <Routes>
            <Route path="/users" element={<div>Select a user from the list</div>} />
            <Route path="/users/:userId" element={<UserDetail />} />
            <Route path="/photos/:userId" element={<UserPhotos />} />
            <Route path="*" element={<Navigate to="/users" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
