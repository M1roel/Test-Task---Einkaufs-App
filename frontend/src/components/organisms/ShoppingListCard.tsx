import { useState } from 'react';
import './ShoppingListCard.scss';
import Headline from '../atoms/Headline';
import AddItemForm from '../molecules/AddItemForm';
import ShoppingListItem from '../molecules/ShoppingListItem';
import ListFooter from '../molecules/ListFooter';

type ShoppingListCardProps = {
  title: string;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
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
    { id: 'demo-5', name: 'Toilettenpapier', checked: false },
    { id: 'demo-6', name: 'Wasser', checked: false },
    { id: 'demo-7', name: 'Eis', checked: false },
    { id: 'demo-8', name: 'Schokolade', checked: false },
    { id: 'demo-9', name: 'Bohnen', checked: false },
    { id: 'demo-10', name: 'Paprika', checked: false },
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
      <Headline level={2}>{title}</Headline>
      <section className="shopping-list-card__main">
        <AddItemForm
          name="new-item"
          placeholder="Neues Produkt hinzufügen..."
          buttonText="Hinzufügen"
          onSubmit={handleAddItem}
        />
        <div className="shopping-list-card__items-container">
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
        </div>
        <ListFooter 
          openCount={items.filter(item => !item.checked).length}
          totalCount={items.length}
        />
      </section>
    </div>
  );
}
