import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { Api } from './api';
import { Auth } from './auth';
import { Router } from '@angular/router';
import { takeUntil } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
declare const $: any;

@Injectable({
  providedIn: 'root',
})
export class Game  {

  
  authService: any = inject(Auth);
  userInfo: any = this.authService.getData();
  casinpSportData: any = [];
  checkLogin: boolean = false;
  checkMobile:boolean = false;
    private platformId = inject(PLATFORM_ID);
  constructor(private _service: Api, private _router: Router) {
    this.authService.getAuthState().subscribe((res: any) => {
      if (res) {
        this.checkLogin = res;
      }
    })

    this.checkMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  }

  gameInfoData: any;
  gameType: any;
  openGamesAndModal(gameInfo: any, type: string): void {
    this.gameType = type;
    this.gameInfoData = gameInfo;

    const typeInfo = this.casinpSportData.find((item: any) => item.sport_id == type);
  }


  openSlotGame(game: any) {
    // this.gameData = undefined;
    let payload = {
      game_uuid: game.uuid || game.game_uuid,
      player_id: this.userInfo?.user_name,
      currency: 'EUR',
      session_id: '',
      return_url: window.location.origin + '/',
      language: '',
      Email: '',
      has_lobby: Number(game?.has_lobby),
      lobby_data: '',
    };

    let url = this.checkLogin ? "api/slotgator/gamesinit" : "api/slotgator/gamesinit_demo";

    this._service.postTestData(url, payload).subscribe((res: any) => {   
      if (res && res?.data.url) {
    //  $('#serachmodal').modal('hide');
        let url = res?.data?.url;
        // window.open(url, '_blank');
        this.openGame(url, "slotgator", game);
        // this._router.navigate(['/game/play'], {queryParams: { url: res?.data?.url } });
      }else{
        // if(this.checkLogin){
        //   // this.toastr.error(res?.data?.message);
        // }else{
        //   $("#loginmodal").modal("show");
        // }
      }
      // if(res?.data?.status == '400'){
      //   this.toastr.error(res?.data?.message);
      // }
    }, 
  err=> {
    // this.shared.loader = false;
    if(this.checkLogin){
    if(err?.error?.message){
      // this.toastr.error(err?.error?.message);
    }else if (err?.error?.data?.message){
      // this.toastr.error(err?.error?.data?.message);
    }
  }else{
    // $("#loginmodal").modal("show");
  }
  }
  )
  }

    getGameCode(info: any): string | undefined {
  return (
    info?.code ||
    info?.game_code ||
    info?.game_id ||
    info?.uuid
  );
}

    opentequityGame(game:any) {
    let payload:any;
    let url:any;
    game.mode = this.checkLogin ? "real" : "fun";
    payload = {
    "sport_id":"tequity",
    "game_id": this.getGameCode(game),
    "back_url" : window.location.origin + '/',
    "mode": this.checkLogin ? "real" : "fun"
    }
    url = this.checkLogin ? "api/tequity/getGameUrl" : "api/tequity/getGameUrlFun";
    

    // $('body').addClass("originalgame-wrapper");
        // if(this.checkLogin){  
        // this.shared.loader = true;
    this._service.postTestData(url, payload).subscribe((res: any) => {
      // this.shared.loader = false;
       if(res.data && res.data.url){
        let url = res.data.url;
        this.openGame(url, "originals", game); 
      }
      else{
        // this.toastr.error(res.message);
      }
    }, 
    err => {
      // this.shared.loader = false;
      // this.toastr.error(err.error.message);
    }
  )

    //     }else{
    //       $('#loginModal').modal('show');
    // }
  }

  openGame(url: string, gametype:any,  game:any) {
    if (isPlatformBrowser(this.platformId)) {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    let hostname = `${window.location.origin}_game_url`;
    let gameInfo = `${window.location.origin}_game_info`;
    sessionStorage.removeItem(hostname);
     sessionStorage.removeItem(gameInfo);
    setTimeout(() => {      
      sessionStorage.setItem(hostname, url);
      sessionStorage.setItem(gameInfo, JSON.stringify(game));
      // console.log("urllllllllllllllllllllllll",sessionStorage.getItem(hostname))
    }, 1);
    // console.log(url, gametype, game)


   setTimeout(() => {
     this._router.navigate(['/game-play'], { queryParams: { game_type : gametype, game_name : game.name ? game.name : game.game_name } })
   }, 10);
    // console.log(url, isMobile);

    // if (isMobile) {
    //   this._router.navigate(['/game'], { queryParams: { game_url: url } })
    // } else {
    //   window.open(url, '_blank');
    // }
    }
  }

  getStackImage(code :any){
    return `images/stake/${code}.avif`;
  }
  
}
