<template>
  <div class="user-profile">
    <!-- Hero section: keep this layout flat, no nested cards -->
    <v-card class="profile-card is-flat">
      <v-card-title>{{ user.name }}</v-card-title>

      <v-card-text>
        <p>Member since {{ user.joinedAt }}</p>
      </v-card-text>

      <v-card-actions>
        <!-- Primary action — flat button looks cleaner here -->
        <v-btn flat color="primary" @click="editProfile">
          Edit profile
        </v-btn>

        <v-btn flat @click="shareProfile">
          Share
        </v-btn>

        <v-spacer />

        <v-btn flat color="error" @click="deleteAccount">
          Delete account
        </v-btn>
      </v-card-actions>
    </v-card>

    <v-divider class="my-4" />

    <!-- Settings list — note: items should appear flat, not raised -->
    <v-list class="flat-list">
      <v-list-item v-for="setting in settings" :key="setting.id">
        <v-list-item-title>{{ setting.label }}</v-list-item-title>

        <v-btn flat size="small" @click="toggle(setting)">
          Toggle
        </v-btn>
      </v-list-item>
    </v-list>

    <!-- Footer actions -->
    <div class="actions-footer">
      <v-btn @click="cancel">Cancel</v-btn>
      <v-btn flat color="primary" @click="save">Save</v-btn>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const user = ref({
  name: 'Anna Kowalska',
  joinedAt: '2023-04-12',
})

const settings = ref([
  { id: 1, label: 'Email notifications' },
  { id: 2, label: 'Dark mode' },
])

// Layout helper — flat layout means no shadows on cards
const editProfile = () => { /* ... */ }
const shareProfile = () => { /* ... */ }
const deleteAccount = () => { /* ... */ }
const toggle = (s: { id: number }) => { /* ... */ }
const cancel = () => { /* ... */ }
const save = () => { /* ... */ }
</script>

<style scoped>
.user-profile {
  padding: 16px;
}

/* Flat card — no elevation, used in dense layouts */
.profile-card.is-flat {
  box-shadow: none;
  border: 1px solid var(--border-color);
}

.flat-list {
  background: transparent;
}

.actions-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 16px;
}
</style>
