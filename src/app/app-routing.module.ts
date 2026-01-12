import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { HomeDashboardComponent } from "./components/home-dashboard/home-dashboard.component";
import { UserDashboardComponent } from "./components/user-dashboard/user-dashboard.component";
import { ProductsDashboardComponent } from "./components/products-dashboard/products-dashboard.component";
import { PostDashboardComponent } from "./post-dashboard/post-dashboard.component";


const routes : Routes = [
    {
        path : 'home',
        component : HomeDashboardComponent
    },
  {
        path : 'user',
        component : UserDashboardComponent
    },
    {
        path: 'products',
        component: ProductsDashboardComponent
    },
     {
        path: 'post',
        component: PostDashboardComponent
    }
]



@NgModule({
imports : [RouterModule.forRoot(routes)]
})

export class AppRoutingModule{

}