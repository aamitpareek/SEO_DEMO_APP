import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
      {
    path: 'game-play', // 👈 सिर्फ इस स्पेसिफिक रूट को SSR/Server मोड पर डालें
    renderMode: RenderMode.Client
  },
    {
    path: 'casino/:id', // 👈 सिर्फ इस स्पेसिफिक रूट को SSR/Server मोड पर डालें
    renderMode: RenderMode.Server
  },

  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
