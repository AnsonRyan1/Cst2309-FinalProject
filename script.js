"use strict";

// === Workout generator ===
const workoutButton = document.getElementById("workout-button");
const workoutResult = document.getElementById("workout-result");

if (workoutButton && workoutResult) {
    const workouts = [
        { routine: "3 rounds: 10 goblet squats, 10 push-ups, 12 kettlebell swings", equipment: "Kettlebell and dumbbells" },
        { routine: "For time: 400 m run, 15 sit-ups, 12 lunges per leg", equipment: "Running track and exercise mat" },
        { routine: "4 rounds: 8 dumbbell rows per side, 12 glute bridges, 30-second plank", equipment: "Dumbbells and exercise mat" },
        { routine: "AMRAP for 15 minutes: 5 burpees, 10 box steps, 15 wall balls", equipment: "Box and medicine ball" },
        { routine: "5 rounds: 6 deadlifts, 8 incline push-ups, 20-second hollow hold", equipment: "Barbell and exercise mat" },
        { routine: "Circuit: 12 kettlebell thrusters, 10 renegade rows, 12 step-ups", equipment: "Kettlebells and a low step" }
    ];

    workoutButton.addEventListener("click", () => {
        const selectedWorkout = workouts[Math.floor(Math.random() * workouts.length)];
        workoutResult.textContent = `${selectedWorkout.routine} — Equipment: ${selectedWorkout.equipment}`;
    });
}

// === Membership form validation ===
const form = document.getElementById("registration-form");

if (form) {
    const message = document.getElementById("form-message");
    const membershipTypes = ["day-pass", "basic", "plus", "all-access", "annual"];
    const validationErrors = [];
    const fields = {
        fullName: { input: document.getElementById("full-name"), error: document.getElementById("full-name-error") },
        email: { input: document.getElementById("email"), error: document.getElementById("email-error") },
        phone: { input: document.getElementById("phone"), error: document.getElementById("phone-error") },
        age: { input: document.getElementById("age"), error: document.getElementById("age-error") },
        membership: { input: document.getElementById("membership"), error: document.getElementById("membership-error") },
        goals: { input: document.getElementById("goals"), error: document.getElementById("goals-error") },
        startDate: { input: document.getElementById("start-date"), error: document.getElementById("start-date-error") },
        emergencyContact: { input: document.getElementById("emergency-contact"), error: document.getElementById("emergency-contact-error") },
        terms: { input: document.getElementById("terms"), error: document.getElementById("terms-error") }
    };

    // Checks an email address and returns true only when it has valid visible parts.
    function validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    }

    // Checks accepted 10-digit phone formats and optionally allows a +1 prefix.
    function validatePhone(phone) {
        return /^(?:\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/.test(phone);
    }

    // Returns a clear age-validation message for the supplied value.
    function validateAge(value) {
        const age = Number(value);
        if (!value) return "Enter your age.";
        if (!Number.isInteger(age)) return "Age must be a number.";
        if (age < 16 || age > 100) return "Age must be from 16 to 100.";
        return "";
    }

    // Maps the selected membership to a short plan label using selection logic.
    function getMembershipLabel(membership) {
        switch (membership) {
            case "day-pass": return "Day Pass";
            case "basic": return "Basic";
            case "plus": return "Plus";
            case "all-access": return "All Access";
            case "annual": return "Annual";
            default: return "";
        }
    }

    // Removes old error text and invalid attributes before a new validation pass.
    function clearValidationMessages() {
        validationErrors.length = 0;
        for (const key of Object.keys(fields)) {
            fields[key].error.textContent = "";
            fields[key].input.removeAttribute("aria-invalid");
        }
        message.textContent = "";
        message.className = "";
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        let valid = true;

        const fail = (key, text) => {
            fields[key].error.textContent = text;
            fields[key].input.setAttribute("aria-invalid", "true");
            validationErrors.push(text);
            valid = false;
        };

        clearValidationMessages();

        if (fields.fullName.input.value.trim().length < 2) {
            fail("fullName", "Enter your full name (at least 2 characters).");
        }

        const email = fields.email.input.value.trim();
        if (!validateEmail(email)) {
            fail("email", "Enter a valid email address.");
        }

        const phone = fields.phone.input.value.trim();
        if (!validatePhone(phone)) {
            fail("phone", "Enter a valid 10-digit phone number, optionally with +1.");
        }

        const ageError = validateAge(fields.age.input.value);
        if (ageError) {
            fail("age", ageError);
        }

        if (!membershipTypes.includes(fields.membership.input.value)) {
            fail("membership", "Choose a membership plan.");
        }

        if (fields.goals.input.value.trim().length < 10) {
            fail("goals", "Describe your fitness goals in at least 10 characters.");
        }

        const startDate = fields.startDate.input.value;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (!startDate || Number.isNaN(Date.parse(startDate)) || new Date(`${startDate}T00:00:00`) < today) {
            fail("startDate", "Choose today or a future start date.");
        }

        const emergency = fields.emergencyContact.input.value.trim();
        const emergencyDigits = emergency.replace(/\D/g, "");
        if (emergency.length < 5 || emergencyDigits.length < 10) {
            fail("emergencyContact", "Enter the contact's name and a 10-digit phone number.");
        }

        if (!fields.terms.input.checked) {
            fail("terms", "You must agree to the membership terms to join.");
        }

        if (valid) {
            const planName = getMembershipLabel(fields.membership.input.value);
            message.textContent = `Success! Your ${planName} registration is complete. Welcome to Ironwood Fitness!`;
            message.className = "success";
            form.reset();
        } else {
            message.textContent = "Please correct the highlighted fields and try again.";
            message.className = "failure";
            const firstInvalid = form.querySelector('[aria-invalid="true"]');
            if (firstInvalid) firstInvalid.focus();
        }
    });
}
