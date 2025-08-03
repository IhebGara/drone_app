import { Component, OnInit } from '@angular/core';
import {Router} from "@angular/router";

@Component({
  selector: 'app-adminsidemenu',
  templateUrl: './adminsidemenu.component.html',
  styleUrls: ['./adminsidemenu.component.scss']
})
export class AdminsidemenuComponent implements OnInit {
  selected: string = 'dashboard';
  constructor(
    private router: Router
  ) { }

  ngOnInit(): void {
  }


  select(item: string) {
    this.selected = item;
  }
  logout() {
    
    this.router.navigate(['/']);
  }
}
