import './ListFooter.scss';
import Text from '../atoms/Text';

type ListFooterProps = {
  openCount: number;
  totalCount: number;
};

export default function ListFooter({ openCount, totalCount }: ListFooterProps) {
  return (
    <div className="list-footer">
      <Text variant="secondary-text">
        {totalCount === 0
          ? 'Nichts auf der Liste. Füge z.B. "Butter" hinzu.'
          : `Offen: ${openCount} / Gesamt: ${totalCount}`}
      </Text>
    </div>
  );
}
