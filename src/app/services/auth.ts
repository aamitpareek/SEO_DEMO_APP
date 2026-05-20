import { Injectable, inject, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private platformId = inject(PLATFORM_ID);
  private router = inject(Router);

  authState = new BehaviorSubject<boolean>(false);

 constructor() {
    if(this.getData() && this.getToken()){
      this.authState.next(true);
    }else{
      this.authState.next(false);
    }
  }

  getAuthState(){
    return this.authState.asObservable();
  }

  setData(data: any) {
    if (isPlatformBrowser(this.platformId)) {
      const hostname = window.location.hostname + '_userInfo';
      localStorage.setItem(hostname, JSON.stringify(data));
    }
  }
  setDataStack(data: any) {
    if (isPlatformBrowser(this.platformId)) {
      const hostname = window.location.hostname + '__buttonStackList';
      localStorage.setItem(hostname, JSON.stringify(data));
    }
  }
  setGlobalData(data: any) {
    if (isPlatformBrowser(this.platformId)) {
      const hostname = window.location.hostname + '_globalData';
      localStorage.setItem(hostname, JSON.stringify(data));
    }
  }

  setToken(token: string) {
    if (isPlatformBrowser(this.platformId)) {
      const hostname = window.location.hostname + '_userToken';
      localStorage.setItem(hostname, token);
      localStorage.setItem(window.location.hostname +'bonuPopup','true');
    }
  }

  getToken(): string | null {
    if (isPlatformBrowser(this.platformId)) {
      const hostname = window.location.hostname + '_userToken';
      return localStorage.getItem(hostname);
    }
    return null;
  }

  getData(): any {
    if (isPlatformBrowser(this.platformId)) {
      const hostname = window.location.hostname + '_userInfo';
      const data = localStorage.getItem(hostname);
      return data ? JSON.parse(data) : null;
    }
    return null;
  }
  getDataStack(): any {
    if (isPlatformBrowser(this.platformId)) {
      const hostname = window.location.hostname + '__buttonStackList';
      const data = localStorage.getItem(hostname);
      return data ? JSON.parse(data) : null;
    }
    return null;
  }
  getGlobalData(): any {
    if (isPlatformBrowser(this.platformId)) {
      const hostname = window.location.hostname + '_globalData';
      const data = localStorage.getItem(hostname);
      return data ? JSON.parse(data) : null;
    }
    return null;
  }
  onLogonOut() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.clear();
      this.authState.next(false);
      this.router.navigate(['/']).then(r => {
        window.location.reload();
      });
    }
  }

    setTheme(data: any) {
    if (isPlatformBrowser(this.platformId)) {
      const hostname = window.location.hostname + '_theme';
      localStorage.setItem(hostname, data);
    }
  }
    getTheme(): any {
    if (isPlatformBrowser(this.platformId)) {
      const hostname = window.location.hostname + '_theme';
      const data = localStorage.getItem(hostname);
      return data ? data : '0';
    }
    return null;
  }
}
