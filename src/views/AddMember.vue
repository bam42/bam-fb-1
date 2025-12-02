<template>
  <h1> Add </h1>
  <MemberForm :member="member" />
  <div>
    <button @click="addMember(member)">Submit</button>
  </div>
</template>

<script setup>
import {getAuth, onAuthStateChanged} from 'firebase/auth'
import {useRouter} from 'vue-router'
import {onBeforeUnmount, ref} from 'vue'
import db from '../firebase'
import {addDoc, collection} from 'firebase/firestore';
import MemberForm from "../components/MemberForm.vue";

const router = useRouter()
const authListener = onAuthStateChanged(getAuth(), function (user) {
  if (!user) { // not logged in
    alert('you must be logged in to view this. redirecting to the home page')
    router.push('/')
  }
});

onBeforeUnmount(() => {
  // clear up listener
  authListener()
});

const member = {
  fullName: '',
  addressLine1: '',
  addressLine2: '',
  city: '',
  state: '',
  zip: '',
};

const addMember = async () => {
  await addDoc(collection(db, 'members'), member);
  router.push('/members');
}
</script>

<style scoped>
.lbl {
  text-align: right;
  width: 100px;
  white-space: nowrap;
}

.fld {
  width: 100%;
}

.frm {
  display: inline-block;
}
</style>
