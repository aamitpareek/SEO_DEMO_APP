import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { AboutUs } from './pages/about-us/about-us';
import { Login } from './pages/login/login';
import { Casino } from './pages/casino/casino';

export const routes: Routes = [
     { path: '', component: Home },
     { path: 'about', component: AboutUs },
     { path: 'login', component: Login },
     { path: 'casino/:id', component: Casino },
             {
            path : 'game-play', loadComponent : () => import("./pages/game-play/game-play").then((m)=> m.GamePlay)
        }
    ];
