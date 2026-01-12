import Input from '../atoms/Input';
import Button from '../atoms/Button';
import './AddItemForm.scss';

type AddItemFormProps = {
  name: string;
  placeholder?: string;
  buttonText?: string;
  onSubmit: (value: string) => void;
};

export default function AddItemForm({
  placeholder = 'Neues Produkt…',
  buttonText = 'Hinzufügen',
  onSubmit,
}: AddItemFormProps) {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const value = (form.elements.namedItem('item') as HTMLInputElement).value;

    if (!value.trim()) return;

    onSubmit(value.trim());
    form.reset();
  };

  return (
    <form className="add-item-form" onSubmit={handleSubmit}>
      <Input type="text" variant="primary-input" placeholder={placeholder} />

      <Button type="submit" variant="primary-btn">
        {buttonText}
      </Button>
    </form>
  );
}
