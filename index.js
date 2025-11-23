// Countdown Timer with setInterval + setTimeout + key detection

const readline = require("readline");

// Create input interface (for detecting key press)
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Ask user for seconds
rl.question("Enter countdown seconds: ", (input) => {
  let seconds = Number(input);

  if (isNaN(seconds) || seconds <= 0) {
    console.log("Invalid input. Please enter a positive number.");
    rl.close();
    return;
  }

  console.log(`Countdown starting from ${seconds} seconds...`);
  console.log('Press "s" at any time to stop the countdown.');

  // Start interval countdown
  const intervalId = setInterval(() => {
    console.log(`Remaining: ${seconds} sec`);
    seconds--;

    if (seconds < 0) {
      clearInterval(intervalId);
      console.log("Countdown Complete!");
      rl.close();
    }
  }, 1000);

  // Detect key press after a delay using setTimeout
  setTimeout(() => {
    process.stdin.on("data", (data) => {
      const key = data.toString().trim().toLowerCase();

      if (key === "s") {
        clearInterval(intervalId);
        console.log('Countdown stopped by user ("s" pressed).');
        rl.close();
      }
    });
  }, 500); // key detection starts after 0.5 sec
});
