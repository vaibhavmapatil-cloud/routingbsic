import { Component, OnInit } from '@angular/core';
import { Ipost } from '../shared/models/post';
import { PostserviceService } from '../service/postservice.service';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {
postData : Array<Ipost> = []
  constructor(

    private postServices : PostserviceService
  ) { }

  ngOnInit(): void {

   this.postServices.fetchAllData()
   .subscribe({
    next : data =>{
      console.log(data)
      this.postData = data
    },
    error : err =>{
      console.log(err)
    }
   })
  }

}
