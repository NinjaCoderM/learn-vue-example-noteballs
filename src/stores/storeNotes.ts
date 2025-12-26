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

  const addNote = (content: string) => {
    let currentDate = new Date().getTime(),
        id = currentDate.toString()

    let note = {
      id,
      content: content
    }

    notes.value.unshift(note)
    
  }

/*
  delete note
*/

  const deleteNote = (idToDelete: string) => {
    notes.value = notes.value.filter(note => { return note.id !== idToDelete })
  }

  return { notes, addNote, deleteNote }
})
