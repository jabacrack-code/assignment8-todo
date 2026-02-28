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
      
      <!-- Issue Display Area -->
      <TodoItem 
        v-for="(issue, index) in issues" 
        :key="issue.id" 
        :todo="issue.title" 
        :index="index" 
        @finish="closeIssue" 
      />
    </el-row>
  </div>
</template>

<script>
import axios from 'axios';
import TodoItem from '@/components/TodoItem.vue';
import { Check } from '@element-plus/icons-vue'

const client = axios.create({
    baseURL: `${import.meta.env.VITE_APP_GITHUB_ENDPOINT}`,
    headers: {
        'Authorization': `token ${import.meta.env.VITE_APP_GITHUB_TOKEN}`,
        'Accept': 'application/vnd.github.v3+json',
        'Content-Type':'application/json',
    },
})

export default {
    name: 'TodosIssues',
    components: {
        TodoItem
    },
    data () {
        return {
            todo: '',
            todos: [],
            issues: [],
            Check
        }
    },
    methods: {
        // Manage todo from here
        addTodo(){
            this.todos.push(this.todo);
            this.todo= '';
        },
        removeTodo(index){
            this.todos.splice(index, 1);
        },
        // Manage issues from here
        closeIssue(index){
            const target = this.issues[index];
            client.patch(`/issues/${target.number}`,
                    {
                        state: "closed"
                    },
                )
                .then(() => {
                  this.issues.splice(index, 1);
            })
        },
        getIssues() {
            client.get('issues')
                .then((res) => {
                    this.issues = res.data
            })
        }
    },
    created() {
        this.getIssues();
        const savedTodos = localStorage.getItem('todos');
        if (savedTodos) {
            this.todos = JSON.parse(savedTodos);
        }
        const savedIssues = localStorage.getItem('issues');
        if (savedIssues) {
            this.issues = JSON.parse(savedIssues);
        } else {
            // Seed with mock issues from the assignment images
            this.issues = [
                { id: 1, number: 1, title: 'APIの作成' },
                { id: 2, number: 2, title: 'todo入力画面を作成する' },
                { id: 3, number: 3, title: 'Routingを設定する' }
            ];
            localStorage.setItem('issues', JSON.stringify(this.issues));
        }
    },
    watch: {
        todos: {
            handler(newTodos) {
                localStorage.setItem('todos', JSON.stringify(newTodos));
            },
            deep: true
        },
        issues: {
            handler(newIssues) {
                localStorage.setItem('issues', JSON.stringify(newIssues));
            },
            deep: true
        }
    }
}
</script>
