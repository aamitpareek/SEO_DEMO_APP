import { Component, inject, PLATFORM_ID } from '@angular/core';
import { FormBuilder, FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Api } from '../../services/api';
import { isPlatformBrowser } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

  loginForm: FormsModule | any;
  fb : any = inject(FormBuilder);
  apiService : any = inject(Api);
   private platformId = inject(PLATFORM_ID);
  constructor(
    private router : Router,
        private title: Title, 
    private meta: Meta,
    private _authService : Auth
  ){
    // this.title.setTitle('Login - User Login page');
    // this.meta.updateTag({ name: 'description', content: 'My login page' });
        this.loginForm = this.fb.group({
      user_name: new FormControl(''),
      password: new FormControl(''),
    });
  }


  submit(){
     if (isPlatformBrowser(this.platformId)) {
        let data = {
      user_name: this.loginForm.controls['user_name'].value,
      password: this.loginForm.controls['password'].value,
      type: 'C'
    }

     this.apiService.postTestData('api/user/login', data).subscribe({
      next : (res:any)=>{
        console.log(res);
                if (res.status && res.data.is_2fa_enabled != '1') {
          this._authService.setData(res.data);
          this._authService.setToken(res.data.token.toString())
          this.router.navigate(['/']).then(() => {
            window.location.reload();
          });
        }
      }
     })
    }
  }
}
