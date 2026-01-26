import { useEffect, useState } from 'react';
import {
  createItem,
  deleteItem,
  getItems,
  updateItem,
  ShoppingItemDto,
} from '../../core/services/item';
import './ShoppingListCard.scss';
import Headline from '../atoms/Headline';
import AddItemForm from '../molecules/AddItemForm';
import ShoppingListItem from '../molecules/ShoppingListItem';
import ListFooter from '../molecules/ListFooter';

type ShoppingListCardProps = {
  title: string;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
};

type ShoppingItem = ShoppingItemDto;

export default function ShoppingListCard({ title }: ShoppingListCardProps) {
  const [items, setItems] = useState<ShoppingItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const data = await getItems();
        setItems(data);
      } catch (e) {
        setError('Fehler beim Laden');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleAddItem = async (name: string) => {
    try {
      const created = await createItem(name);
      setItems((prev) => [created, ...prev]);
    } catch {
      setError('Fehler beim Anlegen');
    }
  };

  const handleToggleItem = async (id: string, bought: boolean) => {
    try {
      const updated = await updateItem(id, bought);
      setItems((prev) => prev.map((it) => (it._id === id ? updated : it)));
    } catch {
      setError('Fehler beim Aktualisieren');
    }
  };

  const handleDeleteItem = async (id: string) => {
    try {
      await deleteItem(id);
      setItems((prev) => prev.filter((item) => item._id !== id));
    } catch {
      setError('Fehler beim Löschen');
    }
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
                key={item._id}
                id={item._id}
                name={item.name}
                checked={item.bought}
                onToggle={handleToggleItem}
                onDelete={handleDeleteItem}
              />
            ))}
          </div>
        </div>
        <ListFooter
          openCount={items.filter((item) => !item.bought).length}
          totalCount={items.length}
        />
      </section>
    </div>
  );
}
