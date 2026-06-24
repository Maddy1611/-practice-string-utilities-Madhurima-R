
//Define and export the following functions:

/* capitalize(str): Converts the first letter of a string to
uppercase.*/
function capitalize(str){
    if (typeof str !== "string" || str.length === 0) {
        return (`not a valid string`);
    }
    return str[0].toUpperCase()+str.slice(1);
}


/*reverse(str): Reverses the characters in a string.*/
function reverse(str){
if (typeof str !== "string" || str.length === 0) {
        return (`not a valid string`);
    }
if (str.length === 1) { 
    return str;
}
        return reverse(str.slice(1))+str.charAt(0);
}

    
/*contains(str, substr): Checks if a substring exists within a
string and returns true or false.*/
function contains(str, substr){
    if (!str || !substr){
        return false;
    }else{
    return str.includes(substr)
}
}


module.exports = {
    capitalize,
    reverse,
    contains,
};
