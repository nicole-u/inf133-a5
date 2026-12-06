import { Routes } from '@angular/router';
import { Expenses } from './expenses/expenses';

export const routes: Routes = [
    { path: '', redirectTo: "/expenses", pathMatch: "full" },
    { path: "expenses", component: Expenses},
];
