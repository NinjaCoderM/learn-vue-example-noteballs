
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
          <button v-if="!editModus"
            @click="addNote"
            :disabled="!newNote"
            
            class="button is-link has-background-success"
          >
            Add New Note
          </button>
          <button v-if="editModus"
            @click="storeNotes.saveEditNote"
            :disabled="!newNote"
            class="button is-link has-background-success"
          >
            Edit Note Save
          </button>
        </div>
      </div>
    </div>

    <Note
      v-for="note in notes"
      :key="note.id"
      :note="note"
      @deleteClicked="storeNotes.deleteNote"
      @editClicked="editNote"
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

const storeNotes = useStoreNotes()
const newNoteRef = ref(null)
const { notes, editModus, newNote } = storeToRefs(storeNotes)

const addNote = () => {
  storeNotes.addNote(newNote.value)
  newNoteRef.value.focus()
}

const editNote = (idToEdit) => {
  storeNotes.editNote(idToEdit)
}


</script>
