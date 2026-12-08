<script setup>
import { withBase } from 'vitepress';
</script>

<template>
  <main class="not-found vp-doc">
    <h1>Page not found</h1>
    <p>The guide may have moved, or the address may be incorrect.</p>
    <p><a :href="withBase('/guides')">Browse all guides</a> or use Search to find the topic.</p>
  </main>
</template>

<style scoped>
.not-found {
  max-width: 720px;
  margin: 0 auto;
  padding: 80px 24px;
}
</style>
