/**
 * return.js - Return issued books
 * Handles the return.html page functionality
 */

/**
 * returnBook - Returns an issued book
 * Changes status back to Available and clears student name
 */
function returnBook() {
  var bookId = document.getElementById("returnBookId").value.trim();

  if (bookId === "") {
    showAlert("returnAlert", "Please enter the Book ID.", "error");
    return;
  }

  var books = getBooks();
  var bookFound = false;
  var returnedBookName = "";
  var i;

  for (i = 0; i < books.length; i++) {
    if (books[i].bookId.toLowerCase() === bookId.toLowerCase()) {
      if (books[i].status !== "Issued") {
        showAlert("returnAlert", "This book is not currently issued.", "error");
        return;
      }

      returnedBookName = books[i].bookName;
      books[i].status = "Available";
      books[i].studentName = "";
      bookFound = true;
      break;
    }
  }

  if (!bookFound) {
    showAlert("returnAlert", "Book not found. Use the exact Book ID (e.g. B003). Check issued books below.", "error");
    return;
  }

  var saved = saveBooks(books);
  if (!saved) {
    showAlert("returnAlert", "Could not save data. Please use http://localhost:8080 to run the app.", "error");
    return;
  }

  document.getElementById("returnForm").reset();
  showAlert("returnAlert", "\"" + returnedBookName + "\" returned successfully!", "success");

  displayReturnableBooks();
}

/**
 * displayReturnableBooks - Shows all issued books that can be returned
 */
function displayReturnableBooks() {
  var allBooks = getBooks();
  var tableBody = document.getElementById("returnTableBody");
  var emptyMessage = document.getElementById("returnEmptyMessage");
  var issuedBooks = [];
  var i;

  for (i = 0; i < allBooks.length; i++) {
    if (allBooks[i].status === "Issued") {
      issuedBooks.push(allBooks[i]);
    }
  }

  tableBody.innerHTML = "";

  if (issuedBooks.length === 0) {
    emptyMessage.style.display = "block";
    return;
  }

  emptyMessage.style.display = "none";

  for (i = 0; i < issuedBooks.length; i++) {
    var book = issuedBooks[i];
    var row = document.createElement("tr");

    row.innerHTML =
      "<td>" + book.bookId + "</td>" +
      "<td>" + book.bookName + "</td>" +
      "<td>" + book.authorName + "</td>" +
      "<td>" + book.studentName + "</td>" +
      "<td><span class=\"status issued\">Issued</span></td>";

    tableBody.appendChild(row);
  }
}

// Set up event listeners when the page loads
document.addEventListener("DOMContentLoaded", function () {
  setActiveNav("return");

  if (!storageReady) {
    showStorageWarning();
  }

  displayReturnableBooks();

  document.getElementById("returnForm").addEventListener("submit", function (event) {
    event.preventDefault();
    returnBook();
  });
});
