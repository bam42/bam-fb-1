<template>
  <h1>Members</h1>
  <div class="member" v-for="member in members">
    <div class="details">
      <div>{{ member.fullName }}</div>
      <div>{{ member.addressLine1 }}</div>
      <div v-if="member.addressLine2">{{ member.addressLine2 }}</div>
      <div>{{ member.city }}, {{ member.state }} {{ member.zip }}</div>
      <router-link :to="'/update/' + member.id" tag="button"><button>Edit</button></router-link>
      <button @click="deleteMember(member.id)">Delete</button>
    </div>
  </div>
  <div class="btm">
    <router-link class="lnk" to="/add">Add Member</router-link>
  </div>
  <DialogsWrapper />
</template>

<script setup>
import {getAuth, onAuthStateChanged} from 'firebase/auth'
import {useRouter} from 'vue-router'
import {onBeforeUnmount} from 'vue'
import {useCollection} from 'vuefire'
import db from '../firebase'
import {collection, doc, deleteDoc} from 'firebase/firestore';
import {createConfirmDialog, DialogsWrapper} from "vuejs-confirm-dialog";
import SimpleDialog from "../components/SimpleDialog.vue";

const useConfirmBeforeAction = (action, props) => {
  const { reveal, onConfirm } = createConfirmDialog(SimpleDialog, props)

  onConfirm(action)

  reveal()
};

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

const members = useCollection(collection(db, 'members')) || [];

const deleteMember = async (id) => {
  useConfirmBeforeAction(async() => {
    const documentRef = doc(collection(db, 'members'), id);
    await deleteDoc(documentRef);
    console.log('deleted member with id: ', id);
  }, {
    question: 'Are you sure you want to delete this member?'
  });
};
</script>

<style scoped>
.member {
  margin-top: 1rem;
  display: flex;
  position: relative;
  text-align: left;
}

.details {
  flex: 1;
  margin-left: 1rem;
}

.lnk {
  margin-left: 1rem;
  margin-right: 1rem;
}

.btm {
  margin-top: 2rem;
}
</style>
