import type { FormEventHandler, ChangeEventHandler } from 'react';

export type NotesFooterProps = {
  contentValue: string,
  onSubmit: FormEventHandler<HTMLFormElement>,
  onChange: ChangeEventHandler<HTMLTextAreaElement>
}

export function NotesFooter({ contentValue, onSubmit, onChange }: NotesFooterProps) {
  return (
    <form className="notes__form" onSubmit={onSubmit}>
      <h4 className="notes__form-title">New Note</h4>
      <div className="notes__form-send">
        <textarea
          className="notes__textarea"
          placeholder="Введите текст заметки"
          value={contentValue}
          onChange={onChange}
          required
        >
        </textarea> 
        <button className="notes__btn-submit" type="submit">
          <span className="material-symbols-outlined">
            send
          </span>
        </button>
      </div>           
    </form>
  );
}
