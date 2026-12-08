# A5
## Authors
Names: Nicole Utama

Emails: nutama@uci.edu

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics
1. What framework(s) did you use?
- Angular


2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.
ng serve --open from root folder. maybe npm install because if you're reading this i probably deleted node_modules


3. How long, in hours, did it take you to complete this assignment?
25-30 hours?? maybe like 22-27 idk somewhere around there


4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.
- project inspired by "https://www.geeksforgeeks.org/angular-js/expense-tracker-using-angular/" but incorporated more utility/local storage/better styling and also idk what a behavior subject is so i rewrote pretty much the entire service
- for local storage: https://dev.to/codewithrajat/mastering-angular-local-storage-simplified-standard-and-interactive-implementation-for-frontend-3lhe
- error management: https://stackoverflow.com/questions/78329902/error-error-ng0500-during-hydration-angular-expected-html-but-found-meta
- the mozilla documentation for local storage
- w3schools string/array methods, html forms

- no ai used this was pure anime music-driven, staying up hella late programming straight from my own fingers. i generated this project and it asked me what ai agents i wanted to connect and i said none. i didn't even know they asked that


5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?
none


## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?

9/10
- 1/1 Styling
- 1/1 Re-used Component
- 0/1 Multiple pages <-- i don't have multiple pages :(
- 2/2 Interactivity
- 3/3 Advanced feature
- 1/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 1/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.
I used a green color scheme since this is an expense tracker, and made sure to set it so there is proper contrast between all the elements. I also changed the default font to some that I pulled from Google Fonts, and set proper backups. The buttons also have background colors that denote whether an action could be considered dangerous (like deleting an expense or clearing the storage) to the user. Tables are also colored, and most, if not all, elements have some kind of padding in order to make things easier to click or tap.


### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.
I created a component called "Expense", which is reused every time the user enters in a new expense and shows up in the table. This component has variables for the name of the expense, the price, the category, and how it was paid for, and is used throughout the app in both storage and display. 


9. pages.
I do not have multiple pages :( but if I did, I likely would've linked them to the different functionalities in my web app, such as adding and deleting expenses. 


10. interactive feature(s).
Since this was created as an expense tracker, users are able to interact with the app by inputting their expenses in accordance with the form. They can also set their budget, and the app will tell them if their total spending has passed their budget. I also added functionality to delete certain expenses, in case users want to see how much money they'll have left at the end of the month, and clear the entire database.



### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.
I backed up expense data and the saved budget to local storage. Each time an expense is created, it is saved to the storage and displayed on screen in a way that's easier to view. This is also the case for the budget, which users have to enter first in order to access the rest of the app. Since each expense is logged and saved between refreshes, people can more easily track their expenses without losing their data when refreshing. Deleting an expense is also shared between the local storage and the rest of the code.


### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.
I chose to demonstrate responsive design because I wanted my app to be usable on a lot of different devices. With the rise of cashless banking and people tending to store their cards/money on their phones, being able to quickly access this app on their phones would be highly beneficial to them. All elements on this app have size multipliers that scale with the size of the device, so buttons and tables render well even if the size of the device changes. I used em and percentages instead of static pixel values wherever possible to ensure that the content would look similar on a variety of different devices.

