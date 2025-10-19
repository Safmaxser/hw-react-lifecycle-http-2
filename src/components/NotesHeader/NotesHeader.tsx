import type { MouseEventHandler } from 'react';

export type NotesHeaderProps = {
  msgError: string,
  onRefresh: MouseEventHandler<HTMLButtonElement> 
}

export function NotesHeader({ msgError, onRefresh }: NotesHeaderProps) {
  return (
    <div className="notes__headline">
      <div className="notes__refresh">
        <h1 className="notes__title">Notes</h1>
        <button className="notes__btn-refresh" type="button" onClick={onRefresh}>
          <span className="material-symbols-outlined">
            autorenew
          </span>
        </button>
      </div>      
      {msgError.length > 0 &&
        <div className="notes__msg-error">
          {msgError}
        </div>          
      } 
    </div>
  );
}
