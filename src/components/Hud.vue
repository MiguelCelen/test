<template>
  <button class="menu" @click="$emit('ga', 'menu')">Menu</button>
</template>

<script setup>
defineProps({
  hoofdstukken: Array,
  huidig: String,
  menuActief: Boolean
})

defineEmits(['ga'])
</script>

<style scoped>
.menu {
  position: fixed;
  top: 24px;
  left: 24px;
  width: 62px;
  height: 62px;
  border-radius: 50%;
  border: 1px solid #f5c542;
  background: rgba(35, 41, 50, .25);
  color: #f2f2f2;
  font-size: 12px;
  cursor: pointer;
  z-index: 60;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
