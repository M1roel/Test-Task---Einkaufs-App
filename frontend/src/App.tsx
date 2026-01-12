import { useState } from 'react';
import './App.scss';
import ShoppingListCard from './components/organisms/ShoppingListCard';

function App() {
  return (
    <div>
      <ShoppingListCard title="Einkaufsliste" />
    </div>
  );
}

export default App;
