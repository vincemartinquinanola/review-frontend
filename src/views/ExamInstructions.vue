<script setup lang="ts">
import { ref, watch, onMounted, computed } from "vue"

interface TodoItem {
  id: string
  label: string
  points: number
  checked: boolean
}

const todoList = ref<TodoItem[]>([
  { id: "a1", label: "POST /api/students — create student", points: 2, checked: false },
  { id: "a2", label: "GET /api/students — list all", points: 2, checked: false },
  { id: "a3", label: "GET /api/students/{id} — get one", points: 2, checked: false },
  { id: "a4", label: "PATCH /api/students/{id} — update", points: 2, checked: false },
  { id: "a5", label: "DELETE /api/students/{id} — delete", points: 2, checked: false },
  { id: "b1", label: "POST /api/books — create book", points: 2, checked: false },
  { id: "b2", label: "GET /api/books — list all", points: 2, checked: false },
  { id: "b3", label: "GET /api/books/{id} — get one", points: 2, checked: false },
  { id: "b4", label: "PATCH /api/books/{id} — update", points: 2, checked: false },
  { id: "b5", label: "DELETE /api/books/{id} — delete", points: 2, checked: false },
  {
    id: "c1",
    label: "POST /api/borrowed-books creates a persistent record",
    points: 5,
    checked: false,
  },
  { id: "c2", label: "Batch borrow: one BorrowedBooks row per book", points: 5, checked: false },
  {
    id: "c3",
    label: "Available copies correctly decrease after a borrow",
    points: 5,
    checked: false,
  },
  {
    id: "c4",
    label: "PATCH /api/borrowed-books/{id} marks record RETURNED",
    points: 5,
    checked: false,
  },
  {
    id: "c5",
    label: "Available copies correctly increase after a return",
    points: 5,
    checked: false,
  },
  { id: "c6", label: "Borrowed Books list consistency", points: 5, checked: false },
  { id: "d1", label: "Student email format is validated", points: 2, checked: false },
  { id: "d2", label: "Student email uniqueness enforced", points: 2, checked: false },
  { id: "d3", label: "Book ISBN uniqueness enforced", points: 2, checked: false },
  {
    id: "d4",
    label: "Student Level-based book count restrictions enforced",
    points: 5,
    checked: false,
  },
  {
    id: "d5",
    label: "Student Level-based copies-per-book restrictions enforced",
    points: 5,
    checked: false,
  },
  { id: "d6", label: "Only Junior/Senior can borrow ARCHIVED books", points: 3, checked: false },
  { id: "d7", label: "Only Senior can borrow RESTRICTED books", points: 3, checked: false },
  { id: "d8", label: "Cannot borrow if only 1 AVAILABLE copy remains", points: 3, checked: false },
  { id: "d9", label: "INACTIVE student is blocked from borrowing", points: 3, checked: false },
  { id: "d10", label: "Deleting a student blocked (rules applied)", points: 3, checked: false },
  { id: "d11", label: "Deleting a book blocked (rules applied)", points: 3, checked: false },
  { id: "d12", label: "Errors returned are readable messages", points: 1, checked: false },
  { id: "e1", label: "Students page — functional CRUD UI", points: 2, checked: false },
  {
    id: "e2",
    label: "Books page — functional CRUD UI, table shows copy counts",
    points: 3,
    checked: false,
  },
  {
    id: "e3",
    label: "Borrowed Books page — list with working RETURN action",
    points: 3,
    checked: false,
  },
  { id: "e4", label: "Borrow Form — student selector + book grid", points: 3, checked: false },
  {
    id: "e5",
    label: "Borrow Form — multi-select with level limit validation",
    points: 2,
    checked: false,
  },
  {
    id: "e6",
    label: "Missing image_link falls back to default_book.jpg",
    points: 2,
    checked: false,
  },
])

const totalScore = computed(() => {
  return todoList.value.filter((item) => item.checked).reduce((sum, item) => sum + item.points, 0)
})

const clearAll = () => {
  if (confirm("Are you sure you want to clear all progress?")) {
    todoList.value.forEach((item) => (item.checked = false))
  }
}

onMounted(() => {
  const saved = localStorage.getItem("exam-todo")
  if (saved) todoList.value = JSON.parse(saved)
})

watch(
  todoList,
  (newList) => {
    localStorage.setItem("exam-todo", JSON.stringify(newList))
  },
  { deep: true },
)
</script>

<template>
  <div class="p-8 max-w-4xl mx-auto bg-background text-ink">
    <!-- CORE REQUIREMENTS SUMMARY -->
    <section class="mb-10 p-6 bg-surface rounded-card border border-border shadow-card">
      <h1 class="text-2xl font-bold text-primary mb-4">Day 1: Student Borrows Books</h1>

      <div class="space-y-6 text-sm">
        <div>
          <h2 class="font-semibold text-ink-muted uppercase tracking-wider mb-2">Entities</h2>
          <ul class="list-disc list-inside space-y-1 ml-2 text-ink-muted">
            <li>
              <strong>Students:</strong> ID, Name, Email (unique), Level (Freshman/Soph/Jr/Sr),
              Status (Active/Inactive)
            </li>
            <li>
              <strong>Books:</strong> ID, Title, Author, ISBN (unique), Copies, Status
              (Avail/Archived/Restricted), Image
            </li>
            <li>
              <strong>BorrowedBooks:</strong> ID, StudentID, BookID, Copies, Dates, BorrowStatus
              (Active/Returned)
            </li>
          </ul>
        </div>

        <div>
          <h2 class="font-semibold text-ink-muted uppercase tracking-wider mb-2">
            Key Restrictions
          </h2>
          <ul class="list-disc list-inside space-y-1 ml-2 text-ink-muted">
            <li>
              <strong>Limits:</strong> Freshman (1b/1c), Sophomore (3b/1c), Junior (5b/2c), Senior
              (6b/3c).
            </li>
            <li>
              <strong>Rules:</strong> Limits apply to total ACTIVE borrows. Only Jr/Sr can borrow
              Archived; only Seniors can borrow Restricted.
            </li>
            <li>
              <strong>Safety:</strong> Cannot borrow if only 1 copy remains. No partial returns.
            </li>
          </ul>
        </div>

        <div>
          <h2 class="font-semibold text-ink-muted uppercase tracking-wider mb-2">API Endpoints</h2>
          <p class="text-ink-muted ml-2">/api/students, /api/books, /api/borrowed-books</p>
        </div>
      </div>
    </section>

    <!-- TODO LIST -->
    <section class="p-6 bg-surface rounded-card border border-border shadow-card">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl font-bold text-primary">Task Checklist</h2>
        <div class="flex items-center gap-4">
          <span class="font-bold text-lg">Score: {{ totalScore }} / 135</span>
          <button
            @click="clearAll"
            class="text-xs px-3 py-1 bg-danger text-white rounded hover:opacity-90"
          >
            Clear All
          </button>
        </div>
      </div>

      <div class="space-y-2">
        <label
          v-for="item in todoList"
          :key="item.id"
          class="flex items-center space-x-3 p-2 rounded hover:bg-background cursor-pointer border-b border-border"
        >
          <input type="checkbox" v-model="item.checked" class="w-5 h-5 accent-primary" />
          <span :class="{ 'line-through text-ink-subtle': item.checked }">
            {{ item.label }}
            <span class="text-xs font-bold text-secondary">({{ item.points }}pts)</span>
          </span>
        </label>
      </div>
    </section>
  </div>
</template>
