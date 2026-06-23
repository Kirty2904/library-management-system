/**
 * books.js - Add, view, and search books
 * Handles the books.html page functionality
 */

/**
 * addBook - Adds a new book to Local Storage
 * Validates input and checks for duplicate Book IDs
 */
function addBook() {
  var bookId = document.getElementById("bookId").value.trim();
  var bookName = document.getElementById("bookName").value.trim();
  var authorName = document.getElementById("authorName").value.trim();

  // Check that all fields are filled
  if (bookId === "" || bookName === "" || authorName === "") {
    showAlert("addAlert", "Please fill in all fields.", "error");
    return;
  }

  // Check if Book ID already exists
  if (findBookById(bookId) !== null) {
    showAlert("addAlert", "A book with this ID already exists.", "error");
    return;
  }

  // Create new book object
  var newBook = {
    bookId: bookId,
    bookName: bookName,
    authorName: authorName,
    status: "Available",
    studentName: ""
  };

  // Get existing books, add new one, and save
  var books = getBooks();
  books.push(newBook);

  var saved = saveBooks(books);
  if (!saved) {
    showAlert("addAlert", "Could not save book. Please use http://localhost:8080 to run the app.", "error");
    return;
  }

  // Clear the form and show success message
  document.getElementById("addBookForm").reset();
  showAlert("addAlert", "Book added successfully!", "success");

  // Refresh the books table from storage
  displayBooks(getBooks());
}

/**
 * displayBooks - Renders books in the table
 * @param {Array} books - Array of book objects to display
 */
function displayBooks(books) {
  var tableBody = document.getElementById("booksTableBody");
  var emptyMessage = document.getElementById("emptyMessage");
  tableBody.innerHTML = "";

  if (books.length === 0) {
    emptyMessage.style.display = "block";
    return;
  }

  emptyMessage.style.display = "none";
  var i;

  for (i = 0; i < books.length; i++) {
    var book = books[i];
    var row = document.createElement("tr");

    // Set status badge class based on book status
    var statusClass = book.status === "Available" ? "available" : "issued";

    row.innerHTML =
      "<td>" + book.bookId + "</td>" +
      "<td>" + book.bookName + "</td>" +
      "<td>" + book.authorName + "</td>" +
      "<td><span class=\"status " + statusClass + "\">" + book.status + "</span></td>";

    tableBody.appendChild(row);
  }
}

/**
 * searchBooks - Filters books by Book ID or Book Name
 * Uses the search type dropdown to decide which field to search
 */
function searchBooks() {
  var searchText = document.getElementById("searchInput").value.trim().toLowerCase();
  var searchType = document.getElementById("searchType").value;
  var allBooks = getBooks();
  var filteredBooks = [];
  var i;

  // If search is empty, show all books
  if (searchText === "") {
    displayBooks(allBooks);
    return;
  }

  for (i = 0; i < allBooks.length; i++) {
    var book = allBooks[i];
    var match = false;

    if (searchType === "bookId") {
      match = book.bookId.toLowerCase().indexOf(searchText) !== -1;
    } else if (searchType === "bookName") {
      match = book.bookName.toLowerCase().indexOf(searchText) !== -1;
    }

    if (match) {
      filteredBooks.push(book);
    }
  }

  displayBooks(filteredBooks);
}

/**
 * clearSearch - Resets search and shows all books again
 */
function clearSearch() {
  document.getElementById("searchInput").value = "";
  displayBooks(getBooks());
}

// Set up event listeners when the page loads
document.addEventListener("DOMContentLoaded", function () {
  setActiveNav("books");

  if (!storageReady) {
    showStorageWarning();
  }

  // Show all books in the table on page load
  displayBooks(getBooks());

  // Handle Add Book form submission
  document.getElementById("addBookForm").addEventListener("submit", function (event) {
    event.preventDefault();
    addBook();
  });

  // Handle search button click
  document.getElementById("searchBtn").addEventListener("click", function () {
    searchBooks();
  });

  // Handle clear search button click
  document.getElementById("clearSearchBtn").addEventListener("click", function () {
    clearSearch();
  });

  // Search as user types (optional live search)
  document.getElementById("searchInput").addEventListener("keyup", function (event) {
    if (event.key === "Enter") {
      searchBooks();
    }
  });
});
