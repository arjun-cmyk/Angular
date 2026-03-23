import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { count } from 'rxjs/internal/operators/count';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  standalone: true,
  // template:'Hello world',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title='Naga Auto Stores';
  imageUrl='https://picsum.photos/200/300';
  imgAlt='Angular';
  // user = {
  //   name:'Naga',
  //   age:26
  // }
  user:any=null;
  ngOnInit() {
    this.user = {
      name:'Ajay',
      age:26
    }
  }
  count = 0;
  saveMe() {
    this.count++;
  }
}
