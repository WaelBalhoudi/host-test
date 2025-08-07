import { Routes } from '@angular/router';
import { UserComponent } from './components/pages/user/user.component';
import { AdminComponent } from './components/pages/admin/admin.component';
import { HomeComponent } from './components/pages/user/components/home/home.component';

import { ServicesComponent } from './components/pages/user/components/services/services.component';
import { AboutComponent } from './components/pages/user/components/about/about.component';
import { UnauthorizedComponent } from './components/pages/unauthorized/unauthorized.component';
import { NotFoundComponent } from './components/pages/not-found/not-found.component';
import { AdminDashboardComponent } from './components/pages/admin/components/admin-dashboard/admin-dashboard.component';

export const routes: Routes = [
    {path:'',component:UserComponent,children:[
        {path:"",component:HomeComponent},
        {path:"Home",component:HomeComponent},
        {path:"about",component:AboutComponent},
        {path:"services",component:ServicesComponent},
        // {path:"contact",component:ContactComponent},
  
    ]},
    {path:"Admin",component:AdminComponent,children:[
        {path:"",component:AdminDashboardComponent},
        {path:"Dashboard",component:AdminDashboardComponent},
  
    ]},
    {path:"unauthorized",component:UnauthorizedComponent},
    {path:"**",component:NotFoundComponent}
];
