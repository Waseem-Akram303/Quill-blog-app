        const titleInput = document.getElementById("title");
        const addBtn = document.getElementById("addBtn");
        const blogsDiv = document.getElementById("blogs");
        const error = document.getElementById("error");

        // Initialize Quill editor
        const quill = new Quill('#editor', {
            theme: 'snow',
            placeholder: 'Write your blog content here...',
            modules: {
                toolbar: [
                    ['bold', 'italic', 'underline', 'strike'],
                    [{ 'header': [1, 2, 3, false] }],
                    [{ 'list': 'ordered'}, { 'list': 'bullet' }],
                    ['link', 'image'],
                    ['clean']
                ]
            }
        });

        // Page load ke time blogs array initialize karo
        let blogsArray = JSON.parse(localStorage.getItem("blogs")) || [];

        // Function to display blogs
        function displayBlogs() {
            blogsDiv.innerHTML = ""; // Clear existing blogs
            blogsArray.forEach((blog, index) => {
                const blogDiv = document.createElement("div");
                blogDiv.classList.add("blog");
                blogDiv.innerHTML = `<h3>${blog.title}</h3> ${blog.content}`;

                const blogDelBtn = document.createElement("button");
                blogDelBtn.classList.add("delBtn");
                blogDelBtn.textContent = "Delete";

                blogDelBtn.addEventListener("click", function(){
                    const confirmBtn = confirm("Are you sure you want to delete it?");
                    if (confirmBtn) {
                        blogsArray.splice(index, 1);
                        localStorage.setItem("blogs", JSON.stringify(blogsArray));
                        displayBlogs();
                    }
                });

                blogDiv.appendChild(blogDelBtn);
                blogsDiv.appendChild(blogDiv);
            });
        }

        // Initial display on page load
        displayBlogs();

        // Add Blog button
        addBtn.addEventListener("click", function() {
            const title = titleInput.value.trim();
            const content = quill.root.innerHTML; // Quill content as HTML

            if (title === "" && quill.getText().trim() === "") {
                error.textContent = "Please fill all fields";
                return;
            }
            if (title === "") {
                error.textContent = "Please enter blog title";
                return;
            }
            if (quill.getText().trim() === "") {
                error.textContent = "Please enter blog content";
                return;
            }

            error.textContent = "";

            const newBlog = { title, content };
            blogsArray.push(newBlog);
            localStorage.setItem("blogs", JSON.stringify(blogsArray));

            titleInput.value = "";
            quill.setContents([]); // Clear editor

            displayBlogs(); // Refresh displayed blogs
        });