import { Component, signal } from '@angular/core';
import { MyFirstComponent } from './my-first-component/my-first-component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('first-angular-project');
  /* name = 'Aymen';
  imageUrl = 'https://picsum.photos/200/150?random=1';

  onClick() {
    console.log('hi Aymen');
  }
  variable=12;*/
  name = 'Aymen';
  age = '25';
  imageUrl = 'https://picsum.photos/200/150?random=1';

  protected onClick() {
    console.log(this.name);
    window.alert("Bonjour"+this.name);
  }
}
