function detectCharacter() {
    const characterInput = document.getElementById("characterInput");
    const result = document.getElementById("result");

    const character = characterInput.value.trim();

    if(isASCII(character)) {
        result.innerText = "The entered character is an ASCII character.";
    } else {
        result.innerText = "The entered character is not an ASCII character.";
    }
}
function isASCII(character){
    return character.charCodeAt(0) <= 127;
}