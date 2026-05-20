import { ChangeDetectorRef, Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { Api } from '../../services/api';
import { ActivatedRoute } from '@angular/router';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { Game } from '../../services/game';

@Component({
  selector: 'app-casino',
  imports: [CommonModule],
  templateUrl: './casino.html',
  styleUrl: './casino.scss',
})
export class Casino implements OnInit {
  limit: number = 40;
  provider: any;
  searchInput: any;
  currentPage: number = 1;
  isLoadMore: boolean = false;
  filteredGameList: any = [];
  count: number = 0;
  sharedService: any;
  isGameLoaded: boolean = false;

  private _cd: any = inject(ChangeDetectorRef);
  private platformId = inject(PLATFORM_ID); // SSR चेक करने के लिए

  constructor(
    private apiService: Api, 
    private ac: ActivatedRoute,
    private game : Game,
        private title: Title, 
    private meta: Meta,
  ) {
        this.ac.params.subscribe((params: any) => {
      this.provider = params['id'];
      if (this.provider) {
        this.getSlotgatorProviderBased();
      }
    });
  }

  ngOnInit(): void {
  //   if(this.provider == "Evoplay"){
  //     this.title.setTitle('Evoplay - game');
  // this.meta.updateTag({ name: 'description', content: 'This is the meta description for my awesome emoplay.' });
  //   }else if(this.provider == "Evolution2"){
  //           this.title.setTitle('Evolution2 - provider');
  // this.meta.updateTag({ name: 'description', content: 'Evolution is cool' });
  //   }

  }

  getSlotgatorProviderBased() {
    let payload = {
      "list_type": "1",
      "provider": this.provider,
      "is_Mobile": "1",
      "page_info": {
          "off_set": 0,
          "limit": 40
      }
    };
    this.apiService.postTestData('api/slotgator/getproviderbasedgame', payload).subscribe(
      (res: any) => {
        if (res && res.status) {
          let dataG = res?.slot_game || [];
          dataG = dataG.filter((ele: any) => ele.is_mobile == 1 || ele.is_mobile == '1' || ele.is_mobile === true);
          dataG = dataG.map((game: any) => ({
            ...game,
            // imageUrl: `https://imagekit.io{game.uuid}.avif`
           imageUrl:  `https://ik.imagekit.io/bmaxmbpyx/Slotgater/new_${game.uuid}.avif`
          }));

          // डेटा लिस्ट में डालना
          this.filteredGameList = [...this.filteredGameList, ...dataG];
          this.isGameLoaded = true;
          
          // ⚠️ समाधान 2: ब्राउज़र पर डिटेक्ट चेंजेस को फोर्स रन करना ताकि UI तुरंत रेंडर हो
          if (isPlatformBrowser(this.platformId)) {
            this._cd.detectChanges();
          }

          Promise.resolve().then(() => {
            this.count = 1;
          });
        } else {
        }
      },
      err => {
        if (this.sharedService) this.sharedService.loader = false;
        this.isGameLoaded = false;
      }
    );
  }


  launchGame(game:any){
    if(game.sport_id != "slotgator"){
      this.game.opentequityGame(game);
    }else{
      this.game.openSlotGame(game);

    }
  }
}
