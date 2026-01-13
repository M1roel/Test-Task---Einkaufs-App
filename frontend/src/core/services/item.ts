const BASE_URL = 'http://localhost:5000/items';

export type ShoppingItemDto = {
  _id: string;
  name: string;
  bought: boolean;
  createdAt: string;
};

export async function getItems(): Promise<ShoppingItemDto[]> {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error('Failed to fetch items');
  return res.json();
}

export async function createItem(name: string): Promise<ShoppingItemDto> {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  });
  if (!res.ok) throw new Error('Failed to create item');
  return res.json();
}

export async function updateItem(id: string, bought: boolean): Promise<ShoppingItemDto> {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ bought }),
  });
  if (!res.ok) throw new Error('Failed to update item');
  return res.json();
}

export async function deleteItem(id: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete item');
}