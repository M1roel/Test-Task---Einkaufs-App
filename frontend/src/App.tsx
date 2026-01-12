import { useState } from 'react';
import './App.scss';
import Text from './components/atoms/Text';
import Headline from './components/atoms/Headline';
import Image from './components/atoms/Image';
import Input from './components/atoms/Input';
import AddItemForm from './components/molecules/AddItemForm';
import Checkbox from './components/atoms/Checkbox';

function App() {
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [subscribe, setSubscribe] = useState(false);

  return (
    <div>
      <Text variant="primary-text">Hello, world!</Text>
      <Text>Hello, world!</Text>
      <Text variant="secondary-text">Hello, worl!</Text>
      <Headline level={1}>This is a primary H1 Headline</Headline>
      <Headline level={2}>This is a default H2 Headline</Headline>
      <Headline level={3}>This is a secondary H3 Headline</Headline>
      <Image
        variant="default-img"
        src="/images/join.png"
        alt="Placeholder Image"
      />
      <Input type="password" placeholder="Password..." />
      <Input variant="primary-input" placeholder="Primary Input" />
      <Input variant="secondary-input" placeholder="Secondary Input" />
      <AddItemForm
        placeholder="Neues Produkt…"
        buttonText="Hinzufügen"
        onSubmit={(value) => alert(`Hinzugefügt: ${value}`)}
        name={''}
      />
      <Checkbox
        label="Accept Terms"
        variant="primary-checkbox"
        checked={acceptTerms}
        onChange={(e) => setAcceptTerms(e.target.checked)}
      />
      <Checkbox
        label="Subscribe to Newsletter"
        variant="secondary-checkbox"
        checked={subscribe}
        onChange={(e) => setSubscribe(e.target.checked)}
      />
    </div>
  );
}

export default App;
