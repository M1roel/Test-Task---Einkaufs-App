import './ListFooter.scss';
import Text from '../atoms/Text';

type ListFooterProps = {
  itemCount: number;
};

export default function ListFooter({ itemCount }: ListFooterProps) {
  return (
    <div className="list-footer">
      <Text variant="secondary-text">
        {itemCount === 0
          ? 'Noch nichts auf der Liste. Füge z.B. "Butter" hinzu.'
          : `Insgesamt ${itemCount} ${itemCount === 1 ? 'Artikel' : 'Artikel'}`}
      </Text>
    </div>
  );
}