import { Component, OnInit } from '@angular/core';
import { ExpenseService } from '../services/expense-service';
import { CommonModule } from '@angular/common';

@Component({
  imports: [],
  selector: 'app-expenses',
  styleUrl: './expenses.scss',
  templateUrl: './expenses.html',
})

export class Expenses {
  expenses:any[] = [];
  visible:boolean = false;
  expenseCategories = [];
}
