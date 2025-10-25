import type { Todo } from "@/types/todo";
import { ref, watch } from "vue";

export function useTodosStorage() {
  const key = "todos";

  let storedTodos = localStorage.getItem(key);
  let todos = ref<Todo[]>(JSON.parse(storedTodos ?? "[]"));

  watch(todos, () => {
    localStorage.setItem(key, JSON.stringify(todos.value));
  })

  return todos;
}
