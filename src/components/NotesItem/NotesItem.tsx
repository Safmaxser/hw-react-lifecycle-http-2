import type { MouseEventHandler } from 'react';
import type { NoteDataModel } from '../../models';

export type NotesItemProps = {
  notesItem: NoteDataModel,
  onDelete: MouseEventHandler<HTMLButtonElement>
}

export function NotesItem({ notesItem, onDelete }: NotesItemProps) {
  return (
    <div className="notes__item">
      <div className="notes__text">
        {notesItem.content}
      </div>
      <button className="notes__btn-del" type="button" data-id={notesItem.id} onClick={onDelete}>❌</button>
    </div>
  );
}
