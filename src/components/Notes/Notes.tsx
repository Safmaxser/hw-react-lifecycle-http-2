import { useState, useEffect } from 'react'
import type { FormEventHandler, ChangeEventHandler, MouseEventHandler } from 'react';
import { NotesHeader, NotesBody, NotesFooter } from '..';
import type { NoteDataModel } from '../../models';
import './Notes.css';

const notesUrl = import.meta.env.VITE_NOTES_URL;

export function Notes() {
  const [notesList, setNotesList] = useState<NoteDataModel[]>([]);
  const [contentValue, setContentValue] = useState<string>('');
  const [msgError, setMsgError] = useState<string>('');

  const updateRequest: () => void = async () => {
    try {
      const response = await fetch(`${notesUrl}/notes`);
      if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
      }
      const result: NoteDataModel[] = await response.json();
      setNotesList(result);
    } catch (error) {
      setMsgError('Ошибка при обновлении списка заметок!');
      console.error('Ошибка при выполнении запроса:', error);    
    }
  };

  const deletionRequest: (id: number) => void = async (id) => {
    try {
      const response = await fetch(`${notesUrl}/notes/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
      } 
      updateRequest();      
    } catch (error) {
      setMsgError('Ошибка при удалении заметки!');
      console.error('Ошибка при выполнении запроса:', error);   
    }
  };

  const addRequest: () => void = async () => {
    try {
      const response = await fetch(`${notesUrl}/notes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: Date.now(),
          content: contentValue
        }),
      });
      if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
      }
      setContentValue('');
      updateRequest();
    } catch (error) {
      setMsgError('Ошибка при добавлении заметки!');
      console.error('Ошибка при выполнении запроса:', error);   
    }
  };

  useEffect(() => {
    if (msgError.length > 0) {
      const timerId = setTimeout(() => {
        setMsgError('');
      }, 3000);
      return () => {
        clearTimeout(timerId);
      };
    }  
  }, [msgError]);

  useEffect(() => {
    updateRequest();
  }, []);

  const onSubmit: FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    if (contentValue.length <= 0) {
      setMsgError('Ошибка! Напишите текст заметки!');
      return;
    }
    addRequest();
  };

  const onChange: ChangeEventHandler<HTMLTextAreaElement> = (event) => {
    setContentValue(event.target.value);
  }  

  const onDelete: MouseEventHandler<HTMLButtonElement> = (event) => {  
    const elementButton = event.target as HTMLButtonElement;
    if (!elementButton.dataset.id) {
      return;
    }  
    const numID: number = Number(elementButton.dataset.id); 
    if (!Number.isFinite(numID)) {
      return;
    }
    deletionRequest(numID); 
  }

  const onRefresh: MouseEventHandler<HTMLButtonElement> = () => {
    updateRequest();
  }

  return (    
    <div className="notes__block">
      <NotesHeader msgError={msgError} onRefresh={onRefresh}/>
      <NotesBody notesList={notesList} onDelete={onDelete} />
      <NotesFooter contentValue={contentValue} onSubmit={onSubmit} onChange={onChange}/>
    </div>
  );
}
