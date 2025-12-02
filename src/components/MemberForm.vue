<template>
  <div class="frm">
    <table>
      <tbody>
      <tr v-if="member.id">
        <td class="lbl"><label>ID:</label></td>
        <td><input v-model="member.id" readonly/></td>
      </tr>
      <tr>
        <td class="lbl"><label>Full Name:</label></td>
        <td><input class="fld" v-model="member.fullName"/></td>
      </tr>
      <tr>
        <td class="lbl"><label>Address Line 1:</label></td>
        <td><input class="fld" v-model="member.addressLine1"/></td>
      </tr>
      <tr>
        <td class="lbl"><label>Address Line 2:</label></td>
        <td><input class="fld" v-model="member.addressLine2"/></td>
      </tr>
      <tr>
        <td class="lbl"><label>City:</label></td>
        <td><input class="fld" v-model="member.city"/></td>
      </tr>
      <tr>
        <td class="lbl"><label>State:</label></td>
        <td><input class="fld" v-model="member.state"/></td>
      </tr>
      <tr>
        <td class="lbl"><label>Zip:</label></td>
        <td><input class="fld" v-model="member.zip"/></td>
      </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
defineProps(['member']);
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
