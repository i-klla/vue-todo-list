<template>
  <div>
    <h1>Это старница поста с ID = {{ $route.params.id }}</h1>
  </div>
</template>

<script>
import router from "@/router/router";

export default {
  methods: {
    router() {
      return router
    }
  }

}
</script>

<style scoped>

</style>