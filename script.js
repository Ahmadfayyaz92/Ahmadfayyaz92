document.getElementById('consultation-form').addEventListener('submit', async function(event) {
    event.preventDefault();

    const form = event.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
        const response = await fetch('/send-email', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            alert('Your request has been sent successfully!');
            form.reset();
        } else {
            alert('There was an error sending your request. Please try again later.');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('There was an error sending your request. Please try again later.');
    }
});