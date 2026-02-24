<template>
  <div id="app">
    <nav class="global-nav">
      <router-link to="/">Home</router-link> |
      <router-link to="/todo-list">TodoList</router-link> |
      <router-link to="/issue-list">IssueList</router-link> |
      <router-link to="/todos-issues" class="active-link">Todos-Issues</router-link>
    </nav>
    <router-view/>
  </div>
</template>

<style>
#app {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
}

.global-nav {
  padding: 30px;
  text-align: center;
}

.global-nav a {
  font-weight: bold;
  color: #2c3e50;
  text-decoration: none;
}

.global-nav a.router-link-exact-active, 
.global-nav a.active-link {
  color: #42b983;
}
</style>
