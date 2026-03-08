import { Routes } from "@angular/router";
import { LoginComponent } from "./login/login.component";
import { EventFormComponent } from "./components/event-form/event-form.component";
import { EventListComponent } from "./components/event-list/event-list.component";

export const routes: Routes = [
    { path: '', component: LoginComponent, pathMatch: 'full' },
    { path: 'create-event', component: EventFormComponent },
    { path: 'admin/events', component: EventListComponent}
];