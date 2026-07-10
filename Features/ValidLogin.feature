Feature: Login functionality
Scenario:Successful Login
Given the user is on login Page
When the user enters username "standard_user" and password "secret_sauce"
And clicks the login button
Then the inventory page should be displayed
