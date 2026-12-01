const submitForm = document.getElementById("submission");
const titleInput = document.getElementById("title");
const titleErrorMessage = document.getElementById("titleError");
const textAreaInput = document.getElementById("blog");
const blogErrorMessage = document.getElementById("blogError");
const blogPostList = document.getElementById("blogPost");
const button = document.getElementById("btn");

const postArr = [];

button.addEventListener("click", () => {
  let titleInputValue = titleInput.value;
  let textAreaContent = textAreaInput.value;

  let post = {
    titleInput: titleInputValue,
    textAreaInput: textAreaContent,
  };
  postArr.push(post);
  console.log(postArr);
  displayPost();
});

function displayPost() {
  blogPostList.innerHTML = "";
  for (let i = 0; i < postArr.length; i++) {
    let li = document.createElement("li");
    let title = document.createElement("h3");
    title.textContent = postArr[i].titleInput;
    let content = document.createElement("p");
    content.textContent = postArr[i].textAreaInput;
    let removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.addEventListener("click", () => {
      postArr.splice(i, 1);
      displayPost();
    });
    let editButton = document.createElement("button");
    editButton.textContent = "Edit";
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
        displayPost();
      }
    });

    li.appendChild(title);
    li.appendChild(content);
    li.appendChild(removeButton);
    li.appendChild(editButton);
    blogPostList.appendChild(li);
  }
}

titleInput.addEventListener("blur", () => {
  if (titleInput.validity.valueMissing) {
    titleErrorMessage.textContent = "Please enter the title";
  } else if (titleInput.tooShort) {
    titleErrorMessage.textContent = "Title is too short.";
  } else {
    titleErrorMessage.textContent = "";
  }
});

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

submitForm.addEventListener("submit", (event) => {
  event.preventDefault();
  titleInput.dispatchEvent(new Event("blur"));
  textAreaInput.dispatchEvent(new Event("blur"));

  if (
    submitForm.checkValidity() &&
    titleInput.value.trim() !== "" &&
    textAreaInput.value.trim() !== ""
  ) {
    alert("Post is added successfully");
  } else {
    alert("Please do the required corrections");
  }
});
