// console.log("Hello World!");
// console.log("This is a test file for Git-KT");

//write a funtion to captilize the first letter of each word in a string
function capitalizeFirstLetter(str) {
    return str.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}
