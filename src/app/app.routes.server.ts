import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
<<<<<<< HEAD
    path: 'project-details/:id',
    renderMode: RenderMode.Server
  },
  {
    path: 'order-details/:id',
    renderMode: RenderMode.Server
  },
  {
=======
>>>>>>> c94b9cd9d45329ab4aaf178d30e42451a6185b2b
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
