<template>
  <h1> Update </h1>
  <div v-if="pending">Loading...</div>
  <div v-else-if="error">Error: {{ error.message }}</div>
  <div v-else>
    <MemberForm :member="member" />
  </div>
  <div>
    <button @click="updateMember(member)">Update</button>
  </div>
</template>

<script setup>
import { getAuth,onAuthStateChanged } from 'firebase/auth'
import {useRoute, useRouter} from 'vue-router'
import { onBeforeUnmount } from 'vue'
import db from '../firebase'
import { useDocument } from 'vuefire'
import {doc, collection, updateDoc} from 'firebase/firestore'
import MemberForm from "../components/MemberForm.vue";


const router = useRouter()
const authListener = onAuthStateChanged(getAuth(),function(user) {
    if (!user) { // not logged in
        alert('you must be logged in to view this. redirecting to the home page')
        router.push('/')
    }
});

onBeforeUnmount(() => {
    // clear up listener
    authListener()
});

// Replace 'yourCollection' and 'yourDocumentId' with actual values
const route = useRoute();
const documentRef = doc(collection(db, 'members'), route.params.id);

const { data: member, pending, error } = useDocument(documentRef)

const updateMember = async () => {
  await updateDoc(documentRef, member.value);
  router.push('/members');
}
</script>

<style scoped>
.member {
  margin-top: 2rem;
  display: flex;
  position: relative;
  text-align: left;
}

.details {
  flex: 1;
  margin-left: 1rem;
}
</style>
