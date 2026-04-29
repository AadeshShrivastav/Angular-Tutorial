import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  name = 'Aadesh';
  isAdmin = true;
  count = 5;
  price = 199.99;
  isLogin = true;

  title = signal("Angular Tutorial Signal");

  getUser() {
    return "Mohit Kumar";
  }
}
