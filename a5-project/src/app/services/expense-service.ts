import { Service } from '@angular/core';
import { Injectable } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Expense } from '../expenses/expense/expense';

@Injectable({
    providedIn: "root"
})

export class ExpenseService {
    public allExpenses = [];

    public load() {

    }
}
