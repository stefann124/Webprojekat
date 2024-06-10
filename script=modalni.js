
    // Fetch the modal HTML
    fetch('modal.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('modalContainer').innerHTML = data;

            // Now that the modal is loaded, set up the event listeners
            const modal = document.getElementById("confirmationModal");
            const deleteButton = document.getElementById("deleteButton");
            const confirmDelete = document.getElementById("confirmDelete");
            const cancelDelete = document.getElementById("cancelDelete");
            const closeModal = document.getElementsByClassName("close")[0];

            deleteButton.onclick = function() {
                modal.style.display = "block";
            }

            confirmDelete.onclick = function() {
                // Perform the delete operation
                alert("Entity deleted!");
                modal.style.display = "none";
            }

            cancelDelete.onclick = function() {
                modal.style.display = "none";
            }

            closeModal.onclick = function() {
                modal.style.display = "none";
            }
        })
        .catch(error => console.error('Error loading modal:', error));
