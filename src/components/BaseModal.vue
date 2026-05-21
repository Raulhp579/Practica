<script setup>

</script>

<template>
  <div class="modal">
    <div class="modal-content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.modal{
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
}
.modal-content{
  background-color: #fff;
  padding: 20px;
  border-radius: 10px;
  width: 50%;
  height: 50%;
  margin: auto;
}
.modal-content h1{
  text-align: center;
  margin-bottom: 20px;
}
.modal-content p{
  text-align: center;
  margin-bottom: 20px;
}
</style>