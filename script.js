// Get HTML elements using their IDs
const submitForm = document.getElementById("submission");
const titleInput = document.getElementById("title");
const titleErrorMessage = document.getElementById("titleError");
const textAreaInput = document.getElementById("blog");
const blogErrorMessage = document.getElementById("blogError");
const blogPostList = document.getElementById("blogPost");
const button = document.getElementById("btn");

//Retrieve previously saved posts from localStorage.
// If no posts exist, initialize an empty array.
const postArr = JSON.parse(localStorage.getItem("blogPosts")) || [];
//Function to save the post array in localStorage
function savePosts() {
  localStorage.setItem("blogPosts", JSON.stringify(postArr));
}
// Listen for form submission
submitForm.addEventListener("submit", (event) => {
  // Prevent the page from refreshing when the form is submitted
  event.preventDefault();
  // Manually trigger blur events to display validation messages
  titleInput.dispatchEvent(new Event("blur"));
  textAreaInput.dispatchEvent(new Event("blur"));
  let titleInputValue = titleInput.value;
  let textAreaValue = textAreaInput.value;

  // Check HTML form validity and make sure inputs are not empty
  if (
    submitForm.checkValidity() &&
    titleInputValue.trim() !== "" &&
    textAreaValue.trim() !== ""
  ) {
    // Create a new blog post object
    let post = {
      id: Date.now(),
      titleInput: titleInputValue.trim(),
      textAreaInput: textAreaValue.trim(),
      timestamp: new Date().toLocaleString(),
    };
    // Add the new post object to the array
    postArr.push(post);
    // Save the updated array in localStorage
    savePosts();
    // Display all blog posts on the webpage
    displayPost();
    // clear the input fields after posting the blog
    titleInput.value = "";
    textAreaInput.value = "";
    alert("Post is added successfully");
  } else {
    alert("Please do required corrections");
  }
});

// Function to display all blog posts on the webpage

function displayPost() {
  blogPostList.innerHTML = "";
  for (let i = 0; i < postArr.length; i++) {
    // Create an li element for each blog post
    let li = document.createElement("li");
    // Create a heading to display the blog title
    let title = document.createElement("h3");
    title.textContent = postArr[i].titleInput;
    // Create a small element to display the post timestamp
    let date = document.createElement("small");
    date.textContent = postArr[i].timestamp;
    // Create a paragraph to display the blog content
    let content = document.createElement("p");
    content.textContent = postArr[i].textAreaInput;

    // Create a Remove button for each blog post
    let removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    // Listen for clicks on the Remove button
    removeButton.addEventListener("click", () => {
      postArr.splice(i, 1);
      savePosts();
      displayPost();
    });

    // Create an Edit button for each blog post
    let editButton = document.createElement("button");
    editButton.textContent = "Edit";
    // Listen for clicks on the Edit button
    editButton.addEventListener("click", () => {
      let updatedTitle = prompt("Edit the title:", postArr[i].titleInput);
      let updatedContent = prompt(
        "Edit the content:",
        postArr[i].textAreaInput,
      );
      if (
        updatedTitle !== null &&
        updatedContent !== null &&
        updatedTitle.trim() !== "" &&
        updatedContent.trim() !== ""
      ) {
        postArr[i].titleInput = updatedTitle;
        postArr[i].textAreaInput = updatedContent;
        savePosts();
        displayPost();
      }
    });
    // Add the title, timestamp, content, and buttons to the list item

    li.appendChild(title);
    li.appendChild(date);
    li.appendChild(content);
    li.appendChild(removeButton);
    li.appendChild(editButton);
    blogPostList.appendChild(li);
  }
}
// Display previously saved posts when the page loads or refreshes
displayPost();

// Listen for the title input losing focus
titleInput.addEventListener("blur", () => {
  if (titleInput.validity.valueMissing) {
    titleErrorMessage.textContent = "Please enter the title";
  } else if (titleInput.tooShort) {
    titleErrorMessage.textContent = "Title is too short.";
  } else {
    titleErrorMessage.textContent = "";
  }
});

// Listen for the blog textarea losing focus
textAreaInput.addEventListener("blur", () => {
  if (textAreaInput.validity.valueMissing) {
    blogErrorMessage.textContent = "Please write a blog";
  } else if (textAreaInput.validity.tooShort) {
    blogErrorMessage.textContent =
      "Blog is too short.Minimum 20 character is required";
  } else if (textAreaInput.validity.tooLong) {
    blogErrorMessage.textContent =
      "Blog is too long. Maximum 500 character is required";
  } else {
    blogErrorMessage.textContent = "";
  }
});
