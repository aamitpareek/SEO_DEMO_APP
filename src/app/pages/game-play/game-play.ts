import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser, Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { Auth } from '../../services/auth';
import { takeUntil } from 'rxjs';
import { Api } from '../../services/api';


@Component({
  selector: 'app-game-play',
  imports: [CommonModule],
  templateUrl: './game-play.html',
  styleUrl: './game-play.scss',
})
export class GamePlay implements OnInit{

    url:any;
    gameType : any;
  user: string | null = '';
  token: string | null = '';
  checkLogin:boolean = false;
    private platformId = inject(PLATFORM_ID);
  constructor(
    private _location : Location, 
    private _ac : ActivatedRoute, 
    private seniizer : DomSanitizer, 
    private _authService : Auth,
    private router : Router,
  ){
  
    // $('body').addClass('gmae_play_wrapper');

         this._authService.getAuthState().subscribe((data: any) => {
           this.checkLogin = data;
         })


    this._ac.queryParams.subscribe((param:any)=>{
          this.url = undefined;
      if(param.sport_url){
        this.url = this.seniizer.bypassSecurityTrustResourceUrl(param.sport_url);

      }else{
        this.gameType = param.game_type;
        this.updateGameUrl();
        if(this.gameType == "originals"){
          // $('body').addClass("originalgame-wrapper");
        }
      }
    })
  }

  ngOnInit(): void {
    this.onReloadPage();
  }
  gameData:any;



    updateGameUrl() {
      if (isPlatformBrowser(this.platformId)) {
    this.url = undefined;
  let hostname = `${window.location.origin}_game_url`;
  let gameInfo = `${window.location.origin}_game_info`;
  let isBonusPopupActive = `${window.location.origin}_isBonusPopupActive`;
  let gameurl = sessionStorage.getItem(hostname);
  let data:any = sessionStorage.getItem(gameInfo)
  let activeBonusPopupData:any = sessionStorage.getItem(isBonusPopupActive);
  console.log(activeBonusPopupData)
  this.gameData = JSON.parse(data);
  // console.log(this.gameData)

  // console.log( this.gameType )
  // if(this.gameData && this.checkLogin && !activeBonusPopupData){
  //   if((!this.gameData.mode || this.gameData.mode != "fun") || this.gameType != "originals" ){
  //     this.getBonusGames();
  //   }
  // }

  if (gameurl) {
    // this.parseGameUrl(gameurl);
    // console.log(gameurl)
    this.url = this.seniizer.bypassSecurityTrustResourceUrl(gameurl);
  }
}
}



  onExitScreen(){
    this._location.back();
  }


  onIframeLoad(iframe: HTMLIFrameElement) {
    // debugger
  try {
    const currentUrl = iframe.contentWindow?.location.href;
    if (currentUrl && currentUrl.includes(window.location.origin)) {
      // window.location.reload();
      // if(this.gameType != "originals"){
        window.location.href = '/';
      // }
    }

  } catch (e) {
     
    const src = iframe.src;

    if (src.includes(window.location.origin)) {
      // window.location.reload();
      if(this.gameType != "originals"){
        window.location.href = '/';
      }
    }
  }
}
onReloadPage(){
  if(this.gameType == "originals"){
    return;
  }
  const navEntries = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];

  const isReload = navEntries.length && navEntries[0].type === 'reload';

  const hasVisited = sessionStorage.getItem('visited-page');

  if (isReload && hasVisited) {
    this.router.navigate(['/']); // home redirect
  } else {
    sessionStorage.setItem('visited-page', 'true');
  }
}



    bonusGameData: any;
allowedProviders: string[] = [];
allowedCategories: string[] = [];
allowedGames: string[] = [];
isBonusActivated:boolean = false;




backToHome(){
  this.router.navigate(['/']);
}


  ngOnDestroy(): void {

    // console.log("inside destroy")
    // $('body').removeClass('gmae_play_wrapper');
    // $('body').removeClass("originalgame-wrapper");
    // $('body').removeClass("swisorignalgames");
    // let hostname = `${window.location.origin}_game_url`;
    // let gameInfo = `${window.location.origin}_game_info`;
    //  sessionStorage.removeItem(hostname);
    //  sessionStorage.removeItem(gameInfo);
    //  sessionStorage.removeItem('visited-page');
      
  }


  //     imageKitUrl(uuid: any): string {
  //   return this._sharedService.getImgtKitForSlotGater(`${uuid}`);
  // }
}
