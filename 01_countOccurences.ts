function countWord(sentence: string, word: string): string { 
    
    let words = sentence.toLowerCase().split(" ");
    let searchWord = word.toLowerCase();

    let count = 0;

   
    for (let i = 0; i < words.length; i++) {

        let currentWord = words[i].replace(/[^a-z]/g, "");
        if (currentWord === searchWord) {
            count++;
        }
    }

    return `The word '${word}' appears ${count} times in the sentence`;
}

console.log(
    countWord(
        "Sachin is the best Player in the world of Cricket, he is one of the best player who have ever played the game",
        "the"
    )
);