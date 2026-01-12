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
        variant="delete-btn"
        onClick={() => onDelete(id)}
      >
        <svg
          aria-label="Löschen"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
          <path d="M10 11v6" />
          <path d="M14 11v6" />
          <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
        </svg>
      </Button>
    </div>
  );
}