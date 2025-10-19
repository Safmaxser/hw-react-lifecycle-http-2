import type { MouseEventHandler } from 'react';
import { NotesItem } from '..';
import type { NoteDataModel } from '../../models';

export type NotesBodyProps = {
  notesList: NoteDataModel[],
  onDelete: MouseEventHandler<HTMLButtonElement>
}

export function NotesBody({ notesList, onDelete }: NotesBodyProps) {
  return (
    <div className="notes__body">
      <div className="notes__list">
        {notesList.map(notesItem => (
          <NotesItem key={notesItem.id} notesItem={notesItem} onDelete={onDelete} />               
        ))}
      </div>
    </div>
  );
}
