import { Component, OnInit } from '@angular/core';
import { ExpenseService } from '../services/expense-service';
import { CommonModule } from '@angular/common';
import { LocalStorage } from '../services/local-storage';
import { Expense } from './expense/expense';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-expenses',
  styleUrl: './expenses.scss',
  templateUrl: './expenses.html',
})

export class Expenses {
  expenses:Expense[] = [];
  visible:boolean = false;
  expenseCategories = ["Rent", "Bills", "Miscellaneous", "Groceries", "Eating Out", "Little Treats", "Clothes", "University", "Microtransactions", "Gas", "Entertainment", "Shopping", "Paying Friends", ];
  paymentMethods = ["Cash", "Debit", "Credit", "Zelle", "Paypal", "Venmo"];
  currentExpense:Expense = new Expense();

  constructor (private expenseService: ExpenseService, private localStorage: LocalStorage) {}

  open() {
    this.visible = true;
  }

  close() {
    this.visible = false;
    this.currentExpense.clearAll;
  }

  add() {
    //add expense with expense service
    console.log("expense added!") //PLACEHOLDER CODE
  }

  delete() {
    //delete expense with expense service
    console.log("expense deleted!") //PLACEHOLDER CODE
  }
}
