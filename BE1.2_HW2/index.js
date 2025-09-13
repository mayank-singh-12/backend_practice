const {initializeDatabase} = require("./db/db.connect");
const Book = require("./models/book.models");
const fs = require("fs");
initializeDatabase()

const jsonData = fs.readFileSync("books.json","utf-8");
const booksData = JSON.parse(jsonData);

function seedData(){
    try{
        for(const bookDetail of booksData){
            const newBook = new Book({
                title:bookDetail.title,
                author: bookDetail.author,
                publishedYear: bookDetail.publishedYear,
                genre: bookDetail.genre,
                language: bookDetail.language,
                country: bookDetail.country,
                rating: bookDetail.rating,
                summary: bookDetail.summary,
                coverImageUrl: bookDetail.coverImageUrl
            })
            newBook.save();
        }
    }catch(error){
        console.log("Error sending data.");
    }
}
seedData();
