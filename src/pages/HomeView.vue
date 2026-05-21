<script>
import BaseModal from '../components/BaseModal.vue';
import { getAlgo } from '../services/ejemploService';
export default {
    components: {
        BaseModal,
    },
    data(){
        return {
            isModalOpen: false,
        }
    },
    methods:{
        openModal(){
            this.isModalOpen = true;
        },
        closeModal(){
            this.isModalOpen = false;
        },

        async getAlgo(){
            const data = await getAlgo();
            console.log(data);
        }
    }
}
</script>

<template>
  <h1>Home</h1>

  <button @click="openModal">Abrir Modal</button>
  <BaseModal v-if="isModalOpen">
    <h1>Modal</h1>
    <p>Este es un modal</p>
    <button @click="closeModal">Cerrar</button>
  </BaseModal>
</template>

<style scoped></style>
