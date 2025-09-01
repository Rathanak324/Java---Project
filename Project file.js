
const book = {
    Library_01: [
    {Author: "Sofia Patel", Book_copies: 30, Book: ["The beginnning", "apple and the person"]},
    {Author: "Isabella Chan", Book_copies: 20, Book: ["The Last Emberstone", "The Art of Loving Quietly"]},
    {Author: "Ethan Park", Book_copies: 53, Book: ["The Clockmaker’s Secret", "Dead Silence in Room 9"]}
    ],

    Library_02: [
    
    {Author: "Noah Kim", Book_copies: 33, Book: ["Echoes of the Firewing", "The Last Clue"]},
    {Author: "Chloe Nakamura", Book_copies: 10, Book: ["Building a Makeup Empire", "The Business of Glam"]}

    ]
};

// Print out specific library

const displayData= (location) => {
    const Books = book[location];
    if(Books && Books.length >0){
        console.log(`=== Library ${location} ===`);

        for(let a=0; a< Books.length; a++){
            console.log(`${a+1}. Author: ${Books[a].Author}, Book copies: ${Books[a].Book_copies}, Book: ${Books[a].Book.join(', ')}`);
        }
    } else if (Books && Books.length === 0) {
    console.log(`Library ${location} exists but has no Book.`);
    } else {
    console.log(`Library ${location} not found.`);
    }

};

// displayData("Library_01");
// displayData("Library_02");


// print all the library

const available = () => {
    for (const library in book) {

        console.log(`\n=== ${library} has:`);

        if (book[library].length === 0) {
            console.log("  (No books yet)");

        } else {

            for (let a = 0; a < book[library].length; a++) {
                console.log(`Author: ${book[library][a].Author} (Copies: ${book[library][a].Book_copies})`);
                for (let b = 0; b < book[library][a].Book.length; b++) {
                    console.log(`   - ${book[library][a].Book[b]}`);
                }
            }
        }
    }
};

// available();

// update Library


const update = (Library_Name, author, copies, books) => {

    if (!book[Library_Name]) {
        book[Library_Name] = [];
        console.log(`Created new library: ${Library_Name}`);
    }

    let authorEntry = null;


    for (let i = 0; i < book[Library_Name].length; i++) {
        if (book[Library_Name][i].Author === author) {
            authorEntry = book[Library_Name][i];
            break;
        }
    }

    if (authorEntry) {

        authorEntry.Book_copies = copies;

        for (let i = 0; i < books.length; i++) {
            if (!authorEntry.Book.includes(books[i])) {
                authorEntry.Book.push(books[i]);
            }
        }

        console.log(`Updated entry for ${author} in ${Library_Name}`);
    } else {
        
        book[Library_Name].push({
            Author: author,
            Book_copies: copies,
            Book: books
        });
        console.log(`Added new entry to ${Library_Name}: ${author}`);
    }
};



update("Library_01", "Mia Tanaka", 15, ["Whispers in the Bamboo", "Stars Beyond the Gate"]);
update("Library_03", "Liam Torres", 40, ["Ocean’s Memory", "The Hidden Pearl"]);

// available();
displayData("Library_03");