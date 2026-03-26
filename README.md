I used for loops since it needed to run the function until the condition was met. I also used some conditionals for the color and category of each card.
I think it is important that the cards are generated dynamically based on the array length because there would be either not enough or a null card if it were tied to anything else. plus there's just nothing else really to base it off of. If I wanted to make it add a 6th or 7th card, I would just increase the amount of random numbers that the index is less than in my for loop. Right now, it is set to 5.
The hardest part was definitely the create.Element stuff. I am still confused by Javascript and just need more practice with it. Also, the random stuff that AI was teaching me was a little weird. This is what it told me to do:
for (let i = 0, i < 5, i++) {
temperatures.push(Math.floor(Math.random() \* 101));
}
Math.random() gives a decimal between 0 and 1. Multiply by 101 and use Math.floor() to get a whole number from 0 to 100.
