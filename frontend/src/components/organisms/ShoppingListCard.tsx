import './ShoppingListCard.scss';
import Headline from '../atoms/Headline';
import AddItemForm from '../molecules/AddItemForm';
import ShoppingListItem from '../molecules/ShoppingListItem';
import Text from '../atoms/Text';
import ListFooter from '../molecules/ListFooter';
import { useState } from 'react';

type ShoppingListCardProps = {
  title: string;
};

type ShoppingItem = {
  id: string;
  name: string;
  checked: boolean;
};

export default function ShoppingListCard({ title }: ShoppingListCardProps) {
  const [items, setItems] = useState<ShoppingItem[]>([
    { id: 'demo-1', name: 'Käse', checked: false },
    { id: 'demo-2', name: 'Wurst', checked: false },
    { id: 'demo-3', name: 'Butter', checked: false },
    { id: 'demo-4', name: 'Brot', checked: false },
  ]);

  const handleAddItem = (name: string) => {
    const newItem: ShoppingItem = {
      id: Date.now().toString(),
      name,
      checked: false,
    };
    setItems((prevItems) => [...prevItems, newItem]);
  };

  const handleToggleItem = (id: string, checked: boolean) => {
    setItems((prevItems) =>
      prevItems.map((item) => (item.id === id ? { ...item, checked } : item)),
    );
  };

  const handleDeleteItem = (id: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  return (
    <div className="shopping-list-card">
      <Headline variant="h2">{title}</Headline>
      <section className="shopping-list-main">
        <AddItemForm
          name="new-item"
          placeholder="Neues Produkt hinzufügen..."
          buttonText="Hinzufügen"
          onSubmit={handleAddItem}
        />
        <section className="shopping-list-items-section">
          <div className="shopping-list-items">
            {items.map((item) => (
              <ShoppingListItem
                key={item.id}
                id={item.id}
                name={item.name}
                checked={item.checked}
                onToggle={handleToggleItem}
                onDelete={handleDeleteItem}
              />
            ))}
          </div>
        </section>
        <ListFooter itemCount={items.length} />
      </section>
    </div>
  );
}
