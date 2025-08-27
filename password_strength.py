import re
import string
import math

def check_strength(password):
    score = 0
    feedback = []

    length = len(password)
    if length < 6:
        feedback.append("Too short")
    elif 6 <= length < 10:
        score += 10
        feedback.append("Fair length")
    else:
        score += 25
        feedback.append("Good length")

    if re.search(r'[a-z]', password):
        score += 10
    if re.search(r'[A-Z]', password):
        score += 10
    if re.search(r'\d', password):
        score += 10
    if re.search(r'[^a-zA-Z0-9]', password):
        score += 15
        feedback.append("Has special characters")
    if password.lower() in common_passwords:
        feedback.append("Too common")
        score -= 30

    score = min(max(score, 0), 100)

    if score < 40:
        strength = "Weak"
    elif 40 <= score < 70:
        strength = "Moderate"
    else:
        strength = "Strong"

    return {"strength": strength, "score": score, "feedback": feedback}

# Very basic list for demo — can be expanded
common_passwords = ["password", "123456", "qwerty", "admin", "letmein"]

# For testing
if __name__ == "__main__":
    pwd = input("Enter your password: ")
    strength, score, feedback = check_strength(pwd)
    print(f"Strength: {strength} ({score}/100)")
    print("Feedback:", "; ".join(feedback))
