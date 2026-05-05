import {value} from "./value.js"
function mail(email) {
    if (email.includes('@gmail.com')) {
        console.log("Valid email");
    } else {
        console.log("Invalid email");
    }
}

export default mail

export function favFn() {
    console.log(`I love ${value} way too much.`);
}