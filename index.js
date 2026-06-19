console.log("Library Management System is working!");

class LibraryItem {
    constructor(title, id, isAvailable = true) {
        this.title = title;
        this.id = id;
        this.isAvailable = isAvailable;
    }

    checkOut() {
        if (this.isAvailable) {
            this.isAvailable = false;
            console.log(`${this.title} has been checked out.`);
        } else {
            console.log(`${this.title} is not available.`);
        }
    }

    returnItem() {
        if (!this.isAvailable) {
            this.isAvailable = true;
            console.log(`${this.title} has been returned.`);
        } else {
            console.log(`${this.title} is already available.`);
        }
    }

    getDetails() {
        console.log(`Title: ${this.title}, ID: ${this.id}, Available: ${this.isAvailable}`);
    }
}

class Book extends LibraryItem {
    constructor(title, id, author, genre, isAvailable = true) {
        super(title, id, isAvailable);
        this.author = author;
        this.genre = genre;
    }

    getBookDetails() {
        console.log(`Book: ${this.title}, ID: ${this.id}, Author: ${this.author}, Genre: ${this.genre}, Available: ${this.isAvailable}`);
    }
}

class DVD extends LibraryItem {
    constructor(title, id, director, duration, isAvailable = true) {
        super(title, id, isAvailable);
        this.director = director;
        this.duration = duration;
    }

    getDVDDetails() {
        console.log(`DVD: ${this.title}, ID: ${this.id}, Director: ${this.director}, Duration: ${this.duration}, Available: ${this.isAvailable}`);
    }
}

class Magazine extends LibraryItem {
    constructor(title, id, issueNumber, publisher, isAvailable = true) {
        super(title, id, isAvailable);
        this.issueNumber = issueNumber;
        this.publisher = publisher;
    }

    getMagazineDetails() {
        console.log(`Magazine: ${this.title}, ID: ${this.id}, Issue Number: ${this.issueNumber}, Publisher: ${this.publisher}, Available: ${this.isAvailable}`);
    }
}

const book1 = new Book("Dresden Files", 200, "Jim Butcher", "Fantasy");
const dvd1 = new DVD("Batman Begins", 367, "Christopher Nolan", "2 hours");
const magazine1 = new Magazine("Jet", 789, 1123, "NotSure");


book1.getBookDetails();

book1.checkOut();
book1.getBookDetails();

book1.returnItem();
book1.getBookDetails();

book1.getDetails();
