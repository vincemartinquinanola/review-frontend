import { createRouter, createWebHistory } from "vue-router"
import HomeView from "../views/HomeView.vue"
import ExamInstructions from "../views/ExamInstructions.vue"

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", name: "home", component: HomeView },
    { path: "/exam-instructions", name: "exam-instructions", component: ExamInstructions },
  ],
})

export default router
