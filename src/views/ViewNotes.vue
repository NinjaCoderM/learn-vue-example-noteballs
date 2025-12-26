
<template>
  <div class="notes">

    <div class="card has-background-success-dark p-4 mb-5">
      <div class="field">
        <div class="control">
          <textarea
            v-model="newNote"
            class="textarea"
            placeholder="Add a new note"
            ref="newNoteRef"
          />
        </div>
      </div>

      <div class="field is-grouped is-grouped-right">
        <div class="control">
          <button
            @click="addNoteEx"
            :disabled="!newNote"
            class="button is-link has-background-success"
          >
            Add New Note
          </button>
        </div>
      </div>
    </div>

    <Note
      v-for="note in notes"
      :key="note.id"
      :note="note"
      @deleteClicked="deleteNoteEx"
    />

  </div>
</template>

<script setup>

/*
  imports
*/

import { ref } from 'vue'
import Note from '@/components/Notes/Note.vue'
import { useStoreNotes } from '@/stores/storeNotes';
import { storeToRefs } from 'pinia'

/*
  notes
*/
const newNote = ref('')
const newNoteRef = ref(null)
const storeNotes = useStoreNotes()
const { notes } = storeToRefs(storeNotes)

const addNoteEx = () => {
  storeNotes.addNote(newNote.value)
  newNote.value = '';
  newNoteRef.value.focus()
}

const deleteNoteEx = (idToDelete) => {
  storeNotes.deleteNote(idToDelete)
}

</script>
