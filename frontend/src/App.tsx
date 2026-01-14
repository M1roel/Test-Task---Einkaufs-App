import { useState } from 'react';
import './App.scss';
import ShoppingListCard from './components/organisms/ShoppingListCard';

function App() {
  return (
    <div className="app-shell">
      <ShoppingListCard title="Einkaufsliste" />
    </div>
  );
}

export default App;
