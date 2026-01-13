import Input from '../atoms/Input';
import Button from '../atoms/Button';
import './AddItemForm.scss';

type AddItemFormProps = {
  name: string;
  placeholder?: string;
  buttonText?: string;
  onSubmit: (value: string) => void | Promise<void>;
};

export default function AddItemForm({
  name,
  placeholder = 'Neues Produkt…',
  buttonText = 'Hinzufügen',
  onSubmit,
}: AddItemFormProps) {
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const value = (form.elements.namedItem(name) as HTMLInputElement).value;

    if (!value.trim()) return;

    await onSubmit(value.trim());
    form.reset();
  };

  return (
    <form className="add-item-form" onSubmit={handleSubmit}>
      <Input
        name={name}
        type="text"
        variant="primary"
        placeholder={placeholder}
      />

      <Button type="submit" variant="primary">
        {buttonText}
      </Button>
    </form>
  );
}
