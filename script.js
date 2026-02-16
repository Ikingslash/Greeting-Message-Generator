// The user will be prompted to enter a name, noun, two adjectives, and a verb. Then, an alert will display a message using the inputs provided by the user.
let Username = prompt("Please enter a name");
let noun = prompt("Please enter a noun");
let adjective = prompt("Please enter a adjective");
let adjective2 = prompt("Please enter another adjective");
let verb = prompt("Please enter a verb");
alert(
  `Hello ${Username}! I hope you have a ${adjective} day! Don't forget to ${verb} your ${adjective2} ${noun}!`,
);
