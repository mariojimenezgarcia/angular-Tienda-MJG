import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Observable, of } from 'rxjs';

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './register-page.component.html',
})
export class RegisterPageComponent {
  fb=inject(FormBuilder)
  hasError = signal(false)
  isPosting = signal(false)
  
  router=inject(Router)
  AuthService=inject(AuthService)

  RegisterForm = this.fb.group({
    email:['',[Validators.required,Validators.email]],
    password:['',[Validators.required,Validators.minLength(6)]],
    fullName:['',[Validators.required]]
  });
  http: any;
  onSubmit(){
    if(this.RegisterForm.invalid){
      this.hasError.set(true)
      setTimeout(()=>{
        this.hasError.set(false);
      },2000);
      return;
    }
    const{email= '', password='',fullName=''}=this.RegisterForm.value
    this.AuthService.register(email!,password!,fullName!).subscribe((isAuthenticated)=>{
        if( isAuthenticated){
          this.router.navigateByUrl('/auth')
          return;
        }
        this.hasError.set(true);
        setTimeout(()=>{
          this.hasError.set(false);
        },2000);
    });
  }

 
 }
