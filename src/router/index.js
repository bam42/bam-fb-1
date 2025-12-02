import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      component: () => import("../views/Home.vue"),
    },
    {
      path: "/register",
      component: () => import("../views/Register.vue"),
    },
    {
      path: "/sign-in",
      component: () => import("../views/SignIn.vue"),
    },
    {
      path: "/members",
      component: () => import("../views/Members.vue"),
    },
    {
      path: "/add",
      component: () => import("../views/AddMember.vue"),
    },
    {
      path: "/update/:id",
      component: () => import("../views/UpdateMember.vue"),
    },
  ],
});

export default router;


