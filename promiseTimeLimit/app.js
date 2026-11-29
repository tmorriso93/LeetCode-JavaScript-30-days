// Understanding the problem
// Imagine you're ordering a pizza, and you tell the pizza shop:

// "You have 30 minutes to deliver my pizza. If it takes any longer, I'm cancelling my order."

// Two things can happen:
// - The pizza arrives in 20 minutes → You accept the pizza.
// - The pizza takes 40 minutes → You cancel the order after 30 minutes.
// That's exactly what we're doing with JavaScript promises. We're giving a function a limited amount of time to finish its job.

var timeLimit = function(fn, t) {
    
    return async function(...args) {
        
        const originalPromise = fn(...args);

        const timeoutPromise = new Promise((resolve, reject) => {
            setTimeout(() => {
                reject("Time Limit Exceeded");
            }, t);
        });

        return Promise.race([originalPromise, timeoutPromise]);
    }
};