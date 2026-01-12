import './ShoppingListItem.scss';
import Checkbox from '../atoms/Checkbox';
import Text from '../atoms/Text';
import Button from '../atoms/Button';

type ShoppingListItemProps = {
  id: string;
  name: string;
  checked: boolean;
  onToggle: (id: string, checked: boolean) => void;
  onDelete: (id: string) => void;
};

export default function ShoppingListItem({
  id,
  name,
  checked,
  onToggle,
  onDelete,
}: ShoppingListItemProps) {
  return (
    <div className="shopping-list-item">
      <Checkbox
        label=""
        checked={checked}
        onChange={(e) => onToggle(id, e.target.checked)}
      />
      <Text variant={checked ? 'item-checked' : 'item-unchecked'}>{name}</Text>
      <Button
        type="button"
        variant="primary-btn"
        onClick={() => onDelete(id)}
      >
        Delete
      </Button>
    </div>
  );
}