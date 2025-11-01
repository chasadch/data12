// Supabase Configuration
const SUPABASE_URL = 'https://biizukombyhrawczmcuh.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJpaXp1a29tYnlocmF3Y3ptY3VoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIwMjgzNDksImV4cCI6MjA3NzYwNDM0OX0.uQbFtU6mgo1Q3sRTQ4-6H3ILL9B3zs7IL-lH2ThB-Bo';

// Initialize Supabase client
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Form submission handler
document.getElementById('earlyAccessForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const nameInput = document.getElementById('nameInput');
    const emailInput = document.getElementById('emailInput');
    const submitButton = e.target.querySelector('button[type="submit"]');
    const successMessage = document.getElementById('successMessage');
    const errorMessage = document.getElementById('errorMessage');
    
    // Get form values
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    
    // Validate inputs
    if (!name || !email) {
        showMessage(errorMessage, 'Please fill in all fields.');
        return;
    }
    
    // Disable button and show loading state
    submitButton.disabled = true;
    submitButton.textContent = 'Submitting...';
    
    // Hide previous messages
    successMessage.style.display = 'none';
    errorMessage.style.display = 'none';
    
    try {
        // Insert data into Supabase
        const { data, error } = await supabase
            .from('early_access_signups')
            .insert([
                {
                    name: name,
                    email: email,
                    created_at: new Date().toISOString()
                }
            ])
            .select();
        
        if (error) {
            throw error;
        }
        
        // Show success message
        showMessage(successMessage, 'Thank you! Your early access request has been submitted.');
        
        // Clear form
        nameInput.value = '';
        emailInput.value = '';
        
    } catch (error) {
        console.error('Error submitting form:', error);
        
        // Check if it's a duplicate email error
        if (error.code === '23505') {
            showMessage(errorMessage, 'This email is already registered.');
        } else {
            showMessage(errorMessage, 'Something went wrong. Please try again.');
        }
    } finally {
        // Re-enable button
        submitButton.disabled = false;
        submitButton.textContent = 'Claim Early Access';
    }
});

// Helper function to show messages
function showMessage(element, message) {
    element.textContent = message;
    element.style.display = 'block';
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        element.style.display = 'none';
    }, 5000);
}