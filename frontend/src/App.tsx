import { useState } from 'react';
import './App.scss';
import Text from './components/atoms/Text';
import ShoppingListCard from './components/organisms/ShoppingListCard';

function App() {
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [subscribe, setSubscribe] = useState(false);

  return (
    <div>
      <ShoppingListCard title="Einkaufsliste" />
    </div>
  );
}

export default App;
