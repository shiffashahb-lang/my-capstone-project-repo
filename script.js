document.getElementById('vagueForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const username = document.getElementById('username').value;
  const email = document.getElementById('email').value;

  if (username === "" || email === "") {
    alert("Please fill in all fields.");
  } else {
    alert("Saved successfully!");
  }
});