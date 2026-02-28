<template>
  <div style="width: 100%; padding: 20px; text-align: center;">
    <h1 style="margin-top: 40px; margin-bottom: 20px;">Todoリスト</h1>
    <!-- todo input form -->
    <form @submit.prevent="addTodo()" style="margin-bottom: 30px; margin-left: 2px; margin-right: 2px;">
      <el-input placeholder="todo" v-model="todo" size="large" clearable></el-input>
    </form>
    <el-row :gutter="12">
      <!-- todo display area -->
      <TodoItem 
        v-for="(todo, index) in todos" 
        :key="'todo-'+index" 
        :todo="todo" 
        :index="index" 
        @finish="removeTodo" 
      />
    </el-row>
  </div>
</template>

<script>
import TodoItem from '@/components/TodoItem.vue';

export default {
    name: 'TodoList',
    components: {
        TodoItem
    },
    data () {
        return {
            todo: '',
            todos: []
        }
    },
    created() {
        const savedTodos = localStorage.getItem('todos');
        if (savedTodos) {
            this.todos = JSON.parse(savedTodos);
        }
    },
    watch: {
        todos: {
            handler(newTodos) {
                localStorage.setItem('todos', JSON.stringify(newTodos));
            },
            deep: true
        }
    },
    methods: {
        addTodo(){
            if (this.todo.trim()) {
                this.todos.push(this.todo);
                this.todo= '';
            }
        },
        removeTodo(index){
            this.todos.splice(index, 1);
        }
    }
}
</script>
