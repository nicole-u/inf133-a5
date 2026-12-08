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



4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.
- project inspired by "https://www.geeksforgeeks.org/angular-js/expense-tracker-using-angular/" but incorporated more utility/local storage and also idk what a behavior subject is
- for local storage: https://dev.to/codewithrajat/mastering-angular-local-storage-simplified-standard-and-interactive-implementation-for-frontend-3lhe
- error management: https://stackoverflow.com/questions/78329902/error-error-ng0500-during-hydration-angular-expected-html-but-found-meta



5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?
none


## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?

*/10
- 1/1 Styling
- 1/1 Re-used Component
- */1 Multiple pages
- */2 Interactivity
- */3 Advanced feature
- */2 Use of design/ accessibility principle (1 base + 1 bonus)
- */2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.
I used a green color scheme since this is an expense tracker, and made sure to set it so there is proper contrast between all the elements. I also changed the default font to some that I pulled from Google Fonts, and set proper backups.


### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.
I created a component called "Expense", which is reused every time the user enters in a new expense and shows up in the table. This component has variables for the name of the expense, the price, the category, and how it was paid for, and is used throughout the app.


9. pages.



10. interactive feature(s).
Since this was created as an expense tracker, users are able to interact with the app by inputting their expenses in accordance with the form. They can also set their budget, and the app will tell them if their total spending has passed their budget. 



### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.
I backed up expense data and the saved budget to local storage. Each time an expense is created, it is saved to the storage and displayed on screen in a way that's easier to view. This way, people can keep track of their expenses without losing their data when refreshing.


### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.


