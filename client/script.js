document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    const submitBtn = document.getElementById('submitBtn');
    const statusMessage = document.getElementById('statusMessage');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get form values
        const formData = {
            name: document.getElementById('name').value,
            className: document.getElementById('className').value,
            department: document.getElementById('department').value
        };

        // UI state update
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>Submitting...</span>';
        submitBtn.disabled = true;
        statusMessage.classList.add('hidden');

        try {
            // Send data to local backend
            const response = await fetch('/api/submissions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            // Show success
            statusMessage.textContent = 'Success! Your information has been recorded.';
            statusMessage.style.color = '#34d399';
            statusMessage.style.background = 'rgba(16, 185, 129, 0.1)';
            statusMessage.style.borderColor = 'rgba(16, 185, 129, 0.2)';
            statusMessage.classList.remove('hidden');
            
            // Reset form
            form.reset();
        } catch (error) {
            console.error('Error submitting form:', error);
            // Show error
            statusMessage.textContent = 'Error saving data. Please try again.';
            statusMessage.style.color = '#f87171';
            statusMessage.style.background = 'rgba(239, 68, 68, 0.1)';
            statusMessage.style.borderColor = 'rgba(239, 68, 68, 0.2)';
            statusMessage.classList.remove('hidden');
        } finally {
            // Restore button state
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
            
            // Hide message after 5 seconds
            setTimeout(() => {
                statusMessage.classList.add('hidden');
            }, 5000);
        }
    });
});
