<template>
  <div style="width: 100%; padding: 20px; text-align: center;">
    <h1 style="margin-top: 40px; margin-bottom: 20px;">Issueリスト</h1>
    <el-button type="success" @click="getIssues()" style="margin-bottom: 20px;">issue取得</el-button>
    <el-row :gutter="12">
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

const client = axios.create({
    baseURL: `${import.meta.env.VITE_APP_GITHUB_ENDPOINT}`,
    headers: {
        'Authorization': `token ${import.meta.env.VITE_APP_GITHUB_TOKEN}`,
        'Accept': 'application/vnd.github.v3+json',
        'Content-Type':'application/json',
    },
})

export default {
    name: 'IssueList',
    components: {
        TodoItem
    },
    data () {
        return {
            issues: []
        }
    },
    created() {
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
        issues: {
            handler(newIssues) {
                localStorage.setItem('issues', JSON.stringify(newIssues));
            },
            deep: true
        }
    },
    methods: {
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
    }
}
</script>
