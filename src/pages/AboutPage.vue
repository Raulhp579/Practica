<script>
import BaseTable from '../components/BaseTable.vue';
export default {
    components: {
        BaseTable,
    },
    data(){
        return {
            cabeceras: [
                {
                    title: 'Nombre',
                    data: 'nombre',
                },
                {
                    title: 'Edad',
                    data: 'edad',
                },
                {
                    title: 'Email',
                    data: 'email',
                },
            ],
            datos: [
                {
                    nombre: 'Juan',
                    edad: 20,
                    email: 'juan@example.com',
                },
                {
                    nombre: 'Maria',
                    edad: 25,
                    email: 'maria@example.com',
                },
                {
                    nombre: 'Pedro',
                    edad: 30,
                    email: 'pedro@example.com',
                },
                {
                    nombre: 'Ana',
                    edad: 35,
                    email: 'ana@example.com',
                },
                {
                    nombre: 'Luis',
                    edad: 40,
                    email: 'luis@example.com',
                },
                {
                    nombre: 'Carlos',
                    edad: 45,
                    email: 'carlos@example.com',
                },
                {
                    nombre: 'Ana',
                    edad: 35,
                    email: 'ana@example.com',
                },
            ],
        }
    }
}
</script>

<template>
  <h1>About</h1>
  <BaseTable :cabeceras="cabeceras" :datos="datos" />
</template>

<style scoped>
h1 {
  margin-bottom: 0.25rem;
  font-size: 1.75rem;
  font-weight: 700;
  color: #1e1b4b;
  letter-spacing: -0.02em;
}
</style>