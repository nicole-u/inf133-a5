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
  budget:number;
  overBudget:boolean = false;
  budgetVisible:boolean = false;
  alertVisible:boolean = false;
  deleteVisible:boolean = false;
  keyToDelete:string = "";
  failedDeletion:boolean = false;

  constructor (private expenseService: ExpenseService, private localStorage: LocalStorageService) {
    //this.expenseService.load();
    this.expenses = this.expenseService.allExpenses;
    for (let i = 0; i < this.expenses.length; i++) {
      this.totalPrice += Number(this.expenses[i].expensePrice.toFixed(2))
      console.log("saved expenses: ", this.expenses[i]);
    }
    this.budget = this.expenseService.savedBudget;
  }

  showAlert() {
    this.alertVisible = true;
  }

  closeAlert() {
    this.alertVisible = false;
  }

  openDelete() {
    this.deleteVisible = true;
  }

  closeDelete() {
    this.deleteVisible = false;
  }

  openBudget() {
    this.budgetVisible = true;
  }

  setBudget() {
    console.log("new budget", this.budget);
    this.expenseService.saveBudget(this.budget)
    this.closeBudget();
  }

  closeBudget() {
    this.budgetVisible = false;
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
    console.log("expense added!")
    console.log(newExpense);
    this.expenseService.save(newExpense);
    this.expenses.push(newExpense);
    this.totalPrice += this.expensePrice;
    this.close();
  }

  delete() {
    try {
      console.log("before deletion", window.localStorage.length)
      var key = "expense" + this.keyToDelete;
      var itemToDelete = this.expenseService.itemAtKey(key).price;
      this.totalPrice -= itemToDelete;
      this.expenseService.delete(key);
      console.log("expense deleted!")
      console.log("after deletion", window.localStorage.length)
      this.failedDeletion = false;
      this.closeDelete();
    } catch {
      this.failedDeletion = true;
    }
  }

  clearAll() {
    this.expenseService.clearAll();
    this.expenses.splice(0, this.expenses.length);
    this.budget = 0;
    this.closeAlert();
  }
}
