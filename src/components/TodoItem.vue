<template>
  <el-col :span="12">
    <el-card shadow="hover" style="margin-bottom: 12px; min-height: 100px; display: flex; align-items: center;">
      <el-row style="width: 100%; display: flex; align-items: center;">
        <el-col :span="20" style="text-align: center; font-size: 16px;">
          {{ todo }}
        </el-col>
        <el-col :span="4" style="text-align: right;">
          <el-button @click="onFinish" circle :icon="Check" type="success" size="large"></el-button>
        </el-col>
      </el-row>
    </el-card>
  </el-col>
</template>

<script>
import { Check } from '@element-plus/icons-vue'

export default {
    name: 'TodoItem',
    props: {
      todo: String,
      index: Number
    },
    data() {
      return {
        Check
      }
    },
    methods: {
        onFinish() {
            this.$emit('finish', this.index);
        }
    }
}
</script>
