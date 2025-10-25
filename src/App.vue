<script setup lang="ts">
import { ref } from 'vue';
import TodoItem from './components/TodoItem.vue';
import type { Todo } from './types/todo';
import { useTodosStorage } from './composables/useStorage';

const todos = useTodosStorage();
const filteredTodos = ref<Todo[]>(todos.value);
const inputTodo = ref<string>("");

function addTodo() {
  if (inputTodo.value === "")
    return;

  const newTodo: Todo = {
    id: Date.now(),
    content: inputTodo.value,
    completed: false
  };

  const newTodos = [...todos.value, newTodo] as Todo[];
  todos.value = newTodos;
  filteredTodos.value = todos.value;
  inputTodo.value = "";
}

function deleteTodo(id: number) {
  todos.value = todos.value.filter(todo => todo.id !== id);
  filteredTodos.value = todos.value;
}

function completeTodo(id: number) {
  todos.value = todos.value.map(todo => {
    if (todo.id === id)
      return { ...todo, completed: !todo.completed };
    return todo;
  })
  filteredTodos.value = todos.value;
}

function setToCompletedTodos() {
  filteredTodos.value = todos.value.filter(todo => todo.completed);
}

function setToUncompletedTodos() {
  filteredTodos.value = todos.value;
}
</script>

<template>
  <div class="p-10 md:p-20">
    <!-- Header -->
    <h1 class="text-3xl mb-5">
      <span class="font-bold underline">Todo App:</span>
      <span class="text-green-500"> VueJS </span>+
      <span class="text-violet-600"> Vite </span>+
      <span class="text-blue-500"> Typescript </span>
    </h1>
    <!-- Header end -->
    <!-- Add todo input -->
    <div class="w-full flex flex-wrap items-center gap-2 mb-10">
      <input v-model="inputTodo" type="text" name="add-todo-input" placeholder="Add todo..."
        class="px-3 py-2 w-full max-w-3xl shadow text-base rounded-md" />
      <button @click="addTodo"
        class="px-5 py-2 bg-neutral-900 text-white rounded-md cursor-pointer hover:bg-neutral-700">Add</button>
      <button @click="setToCompletedTodos"
        class="px-5 py-2 shadow rounded-md bg-green-400 hover:bg-green-200 cursor-pointer">Completed</button>
      <button @click="setToUncompletedTodos"
        class="px-5 py-2 shadow rounded-md bg-blue-400 hover:bg-blue-200 cursor-pointer">All</button>
    </div>
    <!-- Add todo input end -->
    <!-- Todo list -->
    <div class="w-full">
      <p v-if="todos.length === 0" class="text-gray-600">No task for the moment.</p>
      <div v-else class="w-full">
        <TodoItem v-for="todo in filteredTodos" :todo="todo" :delete-todo="deleteTodo" :complete-todo="completeTodo"
          :key="todo.id" />
      </div>
    </div>
    <!-- Todo list end -->
  </div>
</template>

<style scoped></style>
