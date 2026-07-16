import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from './login/login';
import { Profile } from './profile/profile';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Login,Profile],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('myapp');
  //function
  // handleClickEvent(){
  //   console.log("Function called")
  //   this.otherFunction()
  // }
  // otherFunction(){
  //   console.log("other function");
    
  // }

  //data types

  // name="Anil"
  // data:string | number="Hello"

  // other:any=true


  // updateName(){
  //   this.name="Sidhu"
  //   this.data=123

  //   this.other="anil"

  //   this.other=30

  //   this.other={}
  // }

  // updateVar(){
  //   let x:number=30;
  //   console.log(x);
    
  // }

  // sum(a:number,b:number){
  //   console.log(a+b);
    
  // }


  
}
