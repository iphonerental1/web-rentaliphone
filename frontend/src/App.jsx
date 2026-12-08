/**
 * App — root komponen yang membungkus seluruh provider global:
 * BrowserRouter, NotificationProvider, dan AppRoutes.
 */

import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { NotificationProvider } from './contexts/NotificationContext';
import { AppRoutes } from './routes/AppRoutes';

function App() {
  return (
    <BrowserRouter>
      <NotificationProvider>
        <AppRoutes />
      </NotificationProvider>
    </BrowserRouter>
  );
}

export default App;
