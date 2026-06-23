/**
 * app.js - Shared utilities and dashboard logic
 * Used across all pages of the Library Management System
 */

// Key used to store books in Local Storage
var STORAGE_KEY = "libraryBooks";
var INIT_FLAG_KEY = "libraryDataLoaded";

// Default sample books loaded on first visit
var DEFAULT_BOOKS = [
  {
    bookId: "B001",
    bookName: "To Kill a Mockingbird",
    authorName: "Harper Lee",
    status: "Available",
    studentName: ""
  },
  {
    bookId: "B002",
    bookName: "1984",
    authorName: "George Orwell",
    status: "Available",
    studentName: ""
  },
  {
    bookId: "B003",
    bookName: "The Great Gatsby",
    authorName: "F. Scott Fitzgerald",
    status: "Issued",
    studentName: "John Smith"
  },
  {
    bookId: "B004",
    bookName: "Pride and Prejudice",
    authorName: "Jane Austen",
    status: "Available",
    studentName: ""
  },
  {
    bookId: "B005",
    bookName: "The Hobbit",
    authorName: "J.R.R. Tolkien",
    status: "Issued",
    studentName: "Sarah Johnson"
  }
];

/**
 * isLocalStorageAvailable - Checks if the browser allows Local Storage
 * Returns true if storage works, false if blocked (e.g. some file:// modes)
 */
function isLocalStorageAvailable() {
  try {
    var testKey = "__library_test__";
    localStorage.setItem(testKey, "test");
    localStorage.removeItem(testKey);
    return true;
  } catch (error) {
    return false;
  }
}

/**
 * initLibrary - Sets up storage and loads sample books on first visit
 * Runs as soon as this script file loads
 */
function initLibrary() {
  if (!isLocalStorageAvailable()) {
    return false;
  }

  var books = getBooks();

  // Load sample books when storage is empty or broken
  if (books.length === 0) {
    saveBooks(DEFAULT_BOOKS);
    localStorage.setItem(INIT_FLAG_KEY, "true");
  }

  return true;
}

/**
 * getBooks - Reads all books from Local Storage
 * Returns an array of book objects, or empty array if none exist
 */
function getBooks() {
  if (!isLocalStorageAvailable()) {
    return [];
  }

  try {
    var data = localStorage.getItem(STORAGE_KEY);

    if (data === null || data === "") {
      return [];
    }

    var books = JSON.parse(data);

    if (!Array.isArray(books)) {
      return [];
    }

    return books;
  } catch (error) {
    return [];
  }
}

/**
 * saveBooks - Saves the books array to Local Storage
 * @param {Array} books - Array of book objects to save
 * @returns {boolean} true if save worked, false if it failed
 */
function saveBooks(books) {
  if (!isLocalStorageAvailable()) {
    return false;
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
    return true;
  } catch (error) {
    return false;
  }
}

/**
 * findBookById - Finds a single book by its Book ID
 * @param {string} bookId - The Book ID to search for
 * @returns {Object|null} The book object or null if not found
 */
function findBookById(bookId) {
  var books = getBooks();
  var i;

  for (i = 0; i < books.length; i++) {
    if (books[i].bookId && books[i].bookId.toLowerCase() === bookId.toLowerCase()) {
      return books[i];
    }
  }

  return null;
}

/**
 * getBookStats - Calculates total, issued, and available book counts
 * @returns {Object} Object with total, issued, and available counts
 */
function getBookStats() {
  var books = getBooks();
  var total = books.length;
  var issued = 0;
  var available = 0;
  var i;

  for (i = 0; i < books.length; i++) {
    if (books[i].status === "Issued") {
      issued = issued + 1;
    } else {
      available = available + 1;
    }
  }

  return {
    total: total,
    issued: issued,
    available: available
  };
}

/**
 * showAlert - Displays a message to the user
 * @param {string} elementId - ID of the alert div element
 * @param {string} message - Message text to display
 * @param {string} type - Alert type: success, error, or info
 */
function showAlert(elementId, message, type) {
  var alertBox = document.getElementById(elementId);
  if (!alertBox) {
    return;
  }

  alertBox.textContent = message;
  alertBox.className = "alert alert-" + type + " show";

  setTimeout(function () {
    alertBox.classList.remove("show");
  }, 5000);
}

/**
 * showStorageWarning - Shows a warning if Local Storage is not working
 */
function showStorageWarning() {
  var warning = document.getElementById("storageWarning");
  if (!warning) {
    return;
  }

  warning.textContent =
    "Warning: Data cannot be saved in this browser mode. Please open the app using http://localhost:8080/index.html (run the local server) instead of opening the HTML file directly.";
  warning.className = "alert alert-error show";
}

/**
 * setActiveNav - Highlights the current page in the navigation bar
 * @param {string} pageName - Name of the current page (dashboard, books, issue, return)
 */
function setActiveNav(pageName) {
  var links = document.querySelectorAll(".nav-links a");
  var i;

  for (i = 0; i < links.length; i++) {
    var linkPage = links[i].getAttribute("data-page");
    if (linkPage === pageName) {
      links[i].classList.add("active");
    } else {
      links[i].classList.remove("active");
    }
  }
}

/**
 * loadDashboard - Updates dashboard cards with current book statistics
 * Only runs on the dashboard (index.html) page
 */
function loadDashboard() {
  var stats = getBookStats();
  var totalEl = document.getElementById("totalBooks");
  var issuedEl = document.getElementById("issuedBooks");
  var availableEl = document.getElementById("availableBooks");

  if (totalEl) {
    totalEl.textContent = stats.total;
  }
  if (issuedEl) {
    issuedEl.textContent = stats.issued;
  }
  if (availableEl) {
    availableEl.textContent = stats.available;
  }
}

// Initialize library data as soon as this file loads
var storageReady = initLibrary();

// Run dashboard update when the page loads
document.addEventListener("DOMContentLoaded", function () {
  if (!storageReady) {
    showStorageWarning();
  }

  // Only run dashboard code on the dashboard page
  if (document.getElementById("totalBooks")) {
    setActiveNav("dashboard");
    loadDashboard();
  }
});
