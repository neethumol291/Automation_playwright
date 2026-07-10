Feature:Add to cart Functionality
Scenario:Add to cart validation
Given the User is in Login Page
When the user enter username "standard_user" and password "secret_sauce"
When clicks on the login button
Then add two items to the cart 
Then verify the count of items added to the cart
