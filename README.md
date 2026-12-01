##1. How did event.preventDefault() help in handling form submission?
I used event.preventDefault() to stop the browser from automatically submitting the form and refreshing the page. 
This allowed me to use Javascript and CSS to validate the information being entered was correct before registering.

##2. What is the difference between using HTML5 validation attributes and JavaScript-based validation? Why might you use both?
The HTML5 validation attributes provide built in browser validation and provides minial amount of coding control and customizability. 
Javascript-based validation gives you more access and control over how the webpage behaves. you might want to use both 
to work with eachother, for this project i used both because HTML5 validation establishes the input requirements,
while JavaScript allows me to provide more detailed feedback and check things like whether the password and confirm password fields match. 

##3. Explain how you used localStorage to persist and retrieve the username. What are the limitations of localStorage for storing sensitive data?
localStorage.setItem() helped me to save the username after the user successfully registered. I then used localStorage.getItem() when the page loaded

##4. Describe a challenge you faced in implementing the real-time validation and how you solved it.
One challenge i had was implementing the variable and functions to work with each other 

##5. How did you ensure that custom error messages were user-friendly and displayed at the appropriate times?
I honestly had trouble with this could not get it to display when after the user entered the wrong information instead of it showing 
when ever you simply hover over the input box.
