import { Component, OnInit } from '@angular/core';
import { PostserviceService } from 'src/app/service/postservice.service';
import { Iuser } from 'src/app/shared/models/user';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.scss']
})
export class UserDashboardComponent implements OnInit {

  usersArr : Iuser[] = [];
  constructor(

    private userservise : PostserviceService
  ) { }

  ngOnInit(): void {

    this.userservise.fetchUsersData()
    .subscribe({
      next : data => {
        console.log(data);
        this.usersArr = data
      },
      error : err => {
        console.log(err);
        
      }
    })

  }

}
