<template>
  <div>
    <!-- Edge case 1: multiline attributes — regex would fail here -->
    <v-btn
      flat
      color="primary"
      size="large"
      @click="submit"
    >
      Submit form
    </v-btn>

    <!-- Edge case 2: flat appears between other props -->
    <v-btn color="secondary" flat :disabled="loading">
      Cancel
    </v-btn>

    <!-- Edge case 3: this is NOT a v-btn, leave it alone -->
    <v-chip flat color="primary">
      I'm a chip, not a button
    </v-chip>

    <!-- Edge case 4: nested in a slot — still v-btn -->
    <v-tooltip>
      <template #activator="{ props }">
        <v-btn v-bind="props" flat>
          Hover me
        </v-btn>
      </template>
      <span>Tooltip text</span>
    </v-tooltip>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const loading = ref(false)
const submit = () => { /* ... */ }
</script>
