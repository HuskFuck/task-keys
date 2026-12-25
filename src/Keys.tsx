import { useState, KeyboardEvent } from 'react';
import { IItem } from './index';

function EditableItem(props: {
    item: IItem;
    onSave: (id: number, newName: string) => void;
}) {
    const { item, onSave } = props;
    const [isEditing, setIsEditing] = useState(false);
    const [draftName, setDraftName] = useState(item.name);

    const handleStartEdit = () => {
        setDraftName(item.name);
        setIsEditing(true);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
            onSave(item.id, draftName);
            setIsEditing(false);
        } else if (event.key === 'Escape') {
            setDraftName(item.name);
            setIsEditing(false);
        }
    };

    if (isEditing) {
        return (
            <input
                type="text"
                value={draftName}
                onChange={(event) => setDraftName(event.target.value)}
                onKeyDown={handleKeyDown}
                autoFocus
            />
        );
    }

    return <div onClick={handleStartEdit}>{item.name}</div>;
}

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const { initialData, sorting } = props;
    const [items, setItems] = useState<IItem[]>(initialData);

    const handleSave = (id: number, newName: string) => {
        setItems((prevItems) =>
            prevItems.map((item) =>
                item.id === id ? { ...item, name: newName } : item
            )
        );
    };

    const sortedItems = [...items].sort((a, b) =>
        sorting === 'ASC' ? a.id - b.id : b.id - a.id
    );

    return (
        <div>
            {sortedItems.map((item) => (
                <EditableItem
                    key={item.id}
                    item={item}
                    onSave={handleSave}
                />
            ))}
        </div>
    );
}
