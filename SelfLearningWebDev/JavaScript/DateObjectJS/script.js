
// Creating date object
const today = new Date();
console.log(today);


// creating a date using date string
const birthday = new Date("2005-08-15");
console.log(birthday);

// creating a date using year, month and day
const evenDate = new Date(2026, 9, 22);
console.log(evenDate);


// creating a date using timestamp
const dateT = new Date(0);
console.log(dateT.toISOString());


// newDate Vs Date
const first = new Date();
const second = Date();

console.log(first);  // A date object
console.log(second); // A string object


// Getting Date and Time Information
const date1 = new Date(2026, 9, 22, 14, 30, 45);

console.log(date1.getFullYear());
console.log(date1.getMonth());
console.log(date1.getDate());
console.log(date1.getHours());
console.log(date1.getMinutes());
console.log(date1.getSeconds());


// Important Date Getter Methods
const date2 = new Date(2026, 9, 22);
console.log(date2.getDate()); // 22
console.log(date2.getDay());  // 4 (Thursday)


// Getting a Readable Date
const date3 = new Date(2026, 9, 22);
console.log(date3.toDateString());


// 
const date4 = new Date(2026, 9, 22, 14, 30, 45);
console.log(date4.toTimeString());


const date5 = new Date(2026, 9, 22);
console.log(
    date5.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    })
);


// For a date-and-time string in the standardized UTC format, use toISOString()
const date6 = new Date("2026-10-22T00:00:00Z");
console.log(date6.toISOString());


// Changing the Day, Month, and Year
const date11 = new Date(2026, 9, 22);
date.setDate(25);
console.log(date.toDateString());


// 
const date = new Date(2026, 9, 22, 10, 15);

date.setFullYear(2027);
date.setMonth(0);
date.setHours(12);

console.log(date.toDateString());
console.log(date.getHours());


// Moving Forward or Backward by Days
const date12 = new Date(2026, 9, 22);
date.setDate(date12.getDate() + 7);
console.log(date12.toDateString());


// Move back one day:
const date112 = new Date(2026, 9, 22);
date.setDate(date112.getDate() - 1);
console.log(date112.toDateString());


// 
const date = new Date(2026, 9, 22);

console.log(
  date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  })
);


