/**
 * issue.js - Issue books to students
 * Handles the issue.html page functionality
 */

/**
 * issueBook - Issues a book to a student
 * Changes book status to Issued and stores student name
 */
function issueBook() {
  var studentName = document.getElementById("studentName").value.trim();
  var bookId = document.getElementById("issueBookId").value.trim();

  // Validate inputs
  if (studentName === "") {
    showAlert("issueAlert", "Please enter the student name.", "error");
    return;
  }

  if (bookId === "") {
    showAlert("issueAlert", "Please enter the Book ID.", "error");
    return;
  }

  var books = getBooks();
  var bookFound = false;
  var i;

  // Find the book and update its status
  for (i = 0; i < books.length; i++) {
    if (books[i].bookId.toLowerCase() === bookId.toLowerCase()) {
      if (books[i].status === "Issued") {
        showAlert("issueAlert", "This book is already issued.", "error");
        return;
      }

      books[i].status = "Issued";
      books[i].studentName = studentName;
      bookFound = true;
      break;
    }
  }

  if (!bookFound) {
    showAlert("issueAlert", "Book not found. Use the exact Book ID (e.g. B001). Check the Books page.", "error");
    return;
  }

  // Save updated books and refresh the page
  var saved = saveBooks(books);
  if (!saved) {
    showAlert("issueAlert", "Could not save data. Please use http://localhost:8080 to run the app.", "error");
    return;
  }

  document.getElementById("issueForm").reset();
  showAlert("issueAlert", "Book issued successfully to " + studentName + "!", "success");

  displayIssuedBooks();
}

/**
 * displayIssuedBooks - Shows all currently issued books in a table
 */
function displayIssuedBooks() {
  var allBooks = getBooks();
  var tableBody = document.getElementById("issuedTableBody");
  var emptyMessage = document.getElementById("issuedEmptyMessage");
  var issuedBooks = [];
  var i;

  // Collect only issued books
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
      "<td>" + book.studentName + "</td>" +
      "<td><span class=\"status issued\">Issued</span></td>";

    tableBody.appendChild(row);
  }
}

// Set up event listeners when the page loads
document.addEventListener("DOMContentLoaded", function () {
  setActiveNav("issue");

  if (!storageReady) {
    showStorageWarning();
  }

  displayIssuedBooks();

  document.getElementById("issueForm").addEventListener("submit", function (event) {
    event.preventDefault();
    issueBook();
  });
});
