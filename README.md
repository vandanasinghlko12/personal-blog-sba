## Author
Vandana Singh

# Description Of a project
I created a Personal Blog Application using HTML, CSS, and JavaScript. This application allows users to create, display, edit, and delete blog posts. I implemented HTML5 form validation with custom error messages to ensure users enter valid information. I also used JavaScript localStorage to save blog posts so they remain available even after refreshing the browser. Each blog post includes a unique ID and a timestamp showing when it was created.

# How to run the application
* Download or clone the project repository to your computer.
* Open the project folder in Visual Studio Code.
* Locate the index.html file.
* Open index.html directly in your web browser, or use the Live Server extension in VS Code.
* The application is ready to use. No additional installations or dependencies are required.
* Blog posts are saved in the browser's localStorage, so previously saved posts will appear when you reopen the application in the same browser and website origin.

# A reflection on your development process, challenges faced, and how you overcame them.

The challenge I faced was saving blog posts using localStorage so that they would remain available after refreshing the page. I learned how to use JSON.stringify() to save the posts and JSON.parse() to retrieve them. I also learned that I needed to call my display function when the page loads to show previously saved posts.I also worked on making sure that editing and deleting posts updated both the webpage and localStorage correctly.

# Any known issues or features not implemented.

The Personal Blog Application currently supports creating, displaying, editing, and deleting blog posts. It also includes form validation and uses localStorage to save posts.
* Search functionality: Users cannot search for specific blog posts by title or content.

* Categories or tags: Blog posts cannot be organized into different categories.









