// Main application logic
const workoutSelect = document.getElementById('workout-day');
const protocolDisplay = document.getElementById('protocol-display');
const workoutProtocol = document.getElementById('workout-protocol');
const dietPlan = document.getElementById('diet-plan');
const supplements = document.getElementById('supplements');
const saltIntake = document.getElementById('salt-intake');

// Load protocol when workout type is selected
workoutSelect.addEventListener('change', function() {
    const selectedWorkout = this.value;

    if (selectedWorkout === '') {
        protocolDisplay.classList.add('hidden');
        return;
    }

    const protocol = protocols[selectedWorkout];

    if (protocol) {
        // Update all sections
        workoutProtocol.innerHTML = protocol.workout;
        dietPlan.innerHTML = protocol.diet;
        supplements.innerHTML = protocol.supplements;
        saltIntake.innerHTML = protocol.saltIntake;

        // Show protocol display with smooth animation
        protocolDisplay.classList.remove('hidden');

        // Smooth scroll to protocol display
        setTimeout(() => {
            protocolDisplay.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }, 100);
    }
});

// Optional: Add keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        workoutSelect.value = '';
        protocolDisplay.classList.add('hidden');
    }
});

// Optional: Save last selection to localStorage
workoutSelect.addEventListener('change', function() {
    if (this.value) {
        localStorage.setItem('lastWorkout', this.value);
        localStorage.setItem('lastWorkoutDate', new Date().toLocaleDateString());
    }
});

// Optional: Load last selection on page load (if today)
window.addEventListener('DOMContentLoaded', function() {
    const lastWorkout = localStorage.getItem('lastWorkout');
    const lastDate = localStorage.getItem('lastWorkoutDate');
    const today = new Date().toLocaleDateString();

    // Only restore if it's the same day
    if (lastWorkout && lastDate === today) {
        workoutSelect.value = lastWorkout;
        workoutSelect.dispatchEvent(new Event('change'));
    }

    // Show program info banner
    showProgramInfo();
});

// Display program phase information
function showProgramInfo() {
    const startDate = new Date('2026-05-10');
    const endDate = new Date('2026-06-01');
    const today = new Date();

    const daysTotal = 22;
    const daysElapsed = Math.floor((today - startDate) / (1000 * 60 * 60 * 24));
    const daysRemaining = Math.max(0, daysTotal - daysElapsed);

    if (daysRemaining > 0 && daysElapsed >= 0) {
        console.log(`Peak Week Protocol: Day ${daysElapsed + 1} of ${daysTotal} | ${daysRemaining} days to peak`);
    }
}
