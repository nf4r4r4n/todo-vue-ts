<script setup lang="ts">
import type { Todo } from '@/types/todo';

type TodoItemProps = {
  todo: Todo;
  deleteTodo: (id: number) => void;
  completeTodo: (id: number) => void;
};

const { todo, deleteTodo, completeTodo } = defineProps<TodoItemProps>();
</script>

<template>
  <div @click="completeTodo(todo.id)" class="p-2.5 flex justify-between items-center shadow rounded-md mb-5 cursor-pointer">
    <p :class="todo.completed ? 'line-through text-gray-600' : ''">{{ todo.content }}</p>
    <button @click="deleteTodo(todo.id)"
      class="p-1 text-white bg-red-500 rounded-md cursor-pointer hover:bg-red-400">delete</button>
  </div>
</template>
