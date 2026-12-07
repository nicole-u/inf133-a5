import { Component, OnInit } from '@angular/core';
import { ExpenseService } from '../services/expense-service';
import { CommonModule } from '@angular/common';
import { LocalStorageService } from '../services/local-storage';
import { Expense } from './expense/expense';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [CommonModule, FormsModule,],
  selector: 'app-expenses',
  styleUrl: './expenses.scss',
  templateUrl: './expenses.html',
})

export class Expenses {
  expenses:Expense[] = [];
  visible:boolean = false;
  expenseCategories = ["Rent", "Bills", "Miscellaneous", "Groceries", "Eating Out", "Little Treats", "Clothes", "University", "Microtransactions", "Gas", "Entertainment", "Shopping", "Paying Friends", ];
  paymentMethods = ["Cash", "Debit", "Credit", "Zelle", "Paypal", "Venmo"];
  expenseName:string="";
  expensePrice:number=0;
  expenseCategory:string="";
  expenseMethod:string = "";
  totalPrice:number = 0;

  constructor (private expenseService: ExpenseService, private localStorage: LocalStorageService) {
    //this.expenseService.load();
    this.expenses = this.expenseService.allExpenses;
    for (let i = 0; i < this.expenses.length; i++) {
      this.totalPrice += Number(this.expenses[i].expensePrice.toFixed(2))
    }
  }

  open() {
    this.visible = true;
  }

  close() {
    this.visible = false;
    this.expenseName = "";
    this.expensePrice = 0;
    this.expenseCategory = "";
    this.expenseMethod = "";
  }

  add() {
    var newExpense;

    if (this.expenseName) {
      newExpense = new Expense(this.expenseName, Number(this.expensePrice.toFixed(2)), this.expenseCategory, this.expenseMethod);
    } else {
      newExpense = new Expense("", Number(this.expensePrice.toFixed(2)), this.expenseCategory, this.expenseMethod);
    }
    console.log("expense added!") //PLACEHOLDER CODE
    console.log(newExpense);
    this.expenseService.save(newExpense);
    this.expenses.push(newExpense);
    this.totalPrice += this.expensePrice;
    this.close();
  }

  delete() {
    //delete expense with expense service
    console.log("expense deleted!") //PLACEHOLDER CODE
  }
}
