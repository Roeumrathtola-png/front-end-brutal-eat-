import { createRouter, createWebHistory } from 'vue-router'
import RestaurantListView from '@/views/RestaurantListView.vue'
import RestaurantView from '@/views/RestaurantView.vue'
import EditReviewView from '@/views/EditReviewView.vue'
import CartView from '@/views/CartView.vue'
import MyOrdersView from '@/views/MyOrdersView.vue'
import OrderView from '@/views/OrderView.vue'
import OrderDeskView from '@/views/OrderDeskView.vue'
import ManageRestaurantsView from '@/views/ManageRestaurantsView.vue'
import ManageMenuView from '@/views/ManageMenuView.vue'
import ManageDriversView from '@/views/ManageDriversView.vue'
import NotFoundView from '@/views/NotFoundView.vue'
import Main from "@/views/Main.vue"

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'Eat24', component: Main },
    { path: '/resturants', name: 'restaurants', component: RestaurantListView },
    { path: '/restaurants/:id', name: 'restaurant', component: RestaurantView },
    { path: '/reviews/:id/edit', name: 'edit-review', component: EditReviewView },
    { path: '/cart', name: 'cart', component: CartView },
    { path: '/orders', name: 'my-orders', component: MyOrdersView },
    { path: '/orders/:id', name: 'order', component: OrderView },
    { path: '/staff/orders', name: 'order-desk', component: OrderDeskView },
    { path: '/staff/restaurants', name: 'manage-restaurants', component: ManageRestaurantsView },
    { path: '/staff/restaurants/:id/menu', name: 'manage-menu', component: ManageMenuView },
    { path: '/staff/drivers', name: 'manage-drivers', component: ManageDriversView },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },

  ],
})
