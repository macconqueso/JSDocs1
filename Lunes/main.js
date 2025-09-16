/**
 * @author macandqueso
 * @since 2025-09-15
 * @version 1.0.0
 * @link https://jsdoc.app/
 * @tutorial https://jsdoc.app/about-getting-started
 */

/// Variables @type
// These are necessary to clarify data types in functions, which could benefit collaboration and revisions

// Examples without functions

/**
 * @type {number} 
 */
const score = 45;

/**
 * @type {float} 
 */
const temp = 25.5

// Examples with functions 

/**
 * @param {number} currentYear -- current year
 * @param {number} birthYear  -- year of birth
 * @return {number} -- currentYear - birthYear == their age
 */

function findAge(birthYear){
    const currentYear = 2025
    const age = currentYear - birthYear
    console.log('Current age: ' + age)
}

document.getElementById("submitBtn").addEventListener("click", () => {
    const birth = document.getElementById("yearInput").value;
    findAge(birth);
});
