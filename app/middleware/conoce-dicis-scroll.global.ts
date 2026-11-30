export default defineNuxtRouteMiddleware((to, from) => {
  const isConoceDicisRoute = (path: string) =>
    path === '/conoce-dicis' || path.startsWith('/conoce-dicis/')

  if (to.path === '/conoce-dicis/tramites' || to.path.startsWith('/conoce-dicis/tramites/')) {
    return
  }

  if (isConoceDicisRoute(to.path) && isConoceDicisRoute(from.path)) {
    to.meta.scrollToTop = false
  }
})
