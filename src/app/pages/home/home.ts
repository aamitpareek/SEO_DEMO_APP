import { AfterViewInit, ChangeDetectorRef, Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { CommonModule, isPlatformBrowser } from '@angular/common'; 
import { Api } from '../../services/api';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit, AfterViewInit{
  siteData: any = {};
  checkLogin:boolean = false;
  userInfo:any 
  private platformId = inject(PLATFORM_ID);
    private _cd: any = inject(ChangeDetectorRef);
  balance: any = [];
  selectedBal: any = {};
  balInterVal: any;

    get filteredBalance() {

        return this.balance;
    // if (!this.isHideEmptyCur) {
    // }

    return this.balance?.filter((item: any) =>
      item.balance > 0 || item.currency == this.selectedBal?.currency
    );
  }
  constructor(
    private title: Title, 
    private meta: Meta,
    private apiService: Api,
    private _aothService : Auth,
    private router : Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    // this.title.setTitle('Home - My SEO Website');
    // this.meta.updateTag({ name: 'description', content: 'This is the meta description for my awesome homepage.' });
//  if (isPlatformBrowser(this.platformId)) {
      this.apiService.getTestData('api/globalSetting/getGlobalSetting').subscribe({
      next: (data) => {
        this.siteData = data?.data || {};
        if (isPlatformBrowser(this.platformId)) {
            this._cd.detectChanges();
          }
        
      },
      error: (err) => {
        console.error('API Error:', err);
      }
    });

    this._aothService.getAuthState().subscribe({
      next : (res)=> {
          this.checkLogin = res;
      }
    })

        if(isPlatformBrowser(this.platformId)){
      this.getProviderList();
    }

    if(this.checkLogin){
      this.getCasinoSport();
      this.getUserBalance();
    }

    this.userInfo = this._aothService.getData();
  // }
  

  }

    getCasinoSport() {
    this.apiService.getTestData('api/casino/getCasinoSport').subscribe((res: any) => {
      if (res.status) {
        // console.log(res);
        // this.getPopValue('');


      }
    })
  }
  trackByGameUuid(index: number, game: any): string | number {
    return game.id ? game.id : index;
  }
  trackBy(index: number, game: any): string | number {
    return game.id ? game.id : index;
  }
    logout() {
    let data = {
      token: this.userInfo.token,
      user_id: this.userInfo.user_id
    }
    this.apiService.postTestData('api/user/logout', data).subscribe((res: any) => {
      if (res.status) {
        this._aothService.onLogonOut();
        this._aothService.authState.next(false);
        this.router.navigate(['/']).then(() => {
          window.location.reload();
        });


      } else {
        // this.toaster.error(res.message);
      }
    },
      err => {
        // this._sharedService.loader = false;
      }
    )
  }

  providerList:any[] = [];

  ngAfterViewInit(): void {


  }


    getProviderList(){
    this.apiService.getTestData("api/slotgator/getprovider").subscribe((res:any)=>{
      if(res.status){
        // setTimeout(() => {
          
          this.providerList = [...(res.data.data || [])];
          if (isPlatformBrowser(this.platformId)) {
            this._cd.detectChanges();
          }
          // console.log(this.providerList)
        // }, 10);
      this.cdr.detectChanges();
      }
    },
  err => {
    console.log(err);
  }
  )
  }


  navigateCasino(provider: any){
    this.router.navigate(["/casino", provider]);
  }


    getUserBalance() {
    this.apiService.postTestData('api/user/getUserBalance', {})
      .subscribe({
        next: (res: any) => {
          if (res.status) {

            // console.log(data);
            this.balance = res?.data || [];
          if (isPlatformBrowser(this.platformId)) {
            this._cd.detectChanges();
          }
            this.selectedBal = this.balance.find(
              (item: any) =>
                item.is_active == '1'
            );
            if (this.balInterVal) {
              clearTimeout(this.balInterVal);
            }
          }
        },
        error: () => {
          if (this.checkLogin) {
            this.balInterVal = setTimeout(() => {
              this.getUserBalance();
            }, 10000);
          }
        },
        complete: () => {
          if (this.checkLogin) {
            this.balInterVal = setTimeout(() => {
              this.getUserBalance();
            }, 2000);
          }
        }
      },
      );
  }
}
