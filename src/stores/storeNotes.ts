import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useStoreNotes = defineStore('storeNotes', () => {
  
  const notes = ref([
    {
      id: 'id1',
      content: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quidem ipsa commodi sint ut ullam culpa nulla molestiae sunt quia qui maxime, enim quasi officiis aperiam fugit, corrupti omnis, eaque animi.'
    },
    {
      id: 'id2',
      content: 'This is a shorter note! Woo!'
    }
  ])

  const editModus = ref(false);
  const remEditID = ref('');
  const newNote = ref('')


  const addNote = (content: string) => {
    let currentDate = new Date().getTime(),
        id = currentDate.toString()

    let note = {
      id,
      content: content
    }

    notes.value.unshift(note)
    newNote.value = '';
    
  }

  const saveEditNote = () => {
    const content = newNote.value
    const note = notes.value.find(note => note.id === remEditID.value)
    if (note) {
      note.content = content
    }
    newNote.value = '';
    editModus.value = false;
    remEditID.value = ''
  }

/*
  delete note
*/

  const deleteNote = (idToDelete: string) => {
    notes.value = notes.value.filter(note => { return note.id !== idToDelete })
  }

  const editNote = (idToEdit: string) => {
    //notes.value = notes.value.filter(note => { return note.id !== idToEdit })
    editModus.value = true;
    remEditID.value = idToEdit
    const note = notes.value.find(note => note.id === remEditID.value)
    if (note) {
      newNote.value = note.content
    }
  }
  

  return { notes, editModus, newNote,  addNote, deleteNote, editNote, saveEditNote }
})
