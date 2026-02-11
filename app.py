from flask import Flask, render_template, request, redirect, url_for, flash, session
import re

app = Flask(__name__)
app.secret_key = 'super_secret_key'  # Required for flashing messages and session

# Temporary storage for user data
users = {
    "test@example.com": "Password123!"
}

def is_valid_email(email):
    # Google-style email format
    regex = r'^[a-z0-9]+[\._]?[a-z0-9]+[@]\w+[.]\w{2,3}$'
    return re.search(regex, email)

def is_valid_password(password):
    # At least 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char
    if len(password) < 8:
        return False
    if not re.search(r"[A-Z]", password):
        return False
    if not re.search(r"[a-z]", password):
        return False
    if not re.search(r"\d", password):
        return False
    if not re.search(r"[ !@#$%^&*()_+\-=\[\]{};':\"\\|,.<>\/?]", password):
        return False
    return True

@app.route('/', methods=['GET', 'POST'])
def login():
    # If user is already logged in, redirect to dashboard
    if 'user_email' in session:
        return redirect(url_for('dashboard'))

    if request.method == 'POST':
        email = request.form.get('email')
        password = request.form.get('password')

        if not email or not password:
            flash('Please fill in all fields', 'error')
            return redirect(url_for('login'))

        if not is_valid_email(email):
            flash('Invalid email format', 'error')
            return redirect(url_for('login'))

        # Check credentials
        if email in users:
            if users[email] == password:
                session['user_email'] = email # Set session
                flash('Login successful!', 'success')
                return redirect(url_for('dashboard'))
            else:
                flash('Invalid credentials', 'error')
                return redirect(url_for('login'))
        else:
            # Treat as new user for this demo
            users[email] = password
            session['user_email'] = email # Set session
            flash('Account created and logged in!', 'success')
            return redirect(url_for('dashboard'))

    return render_template('login.html')

@app.route('/dashboard')
def dashboard():
    if 'user_email' not in session:
        flash('Please login to access the dashboard', 'error')
        return redirect(url_for('login'))
    
    return render_template('dashboard.html', email=session['user_email'])

@app.route('/logout')
def logout():
    session.pop('user_email', None)
    flash('You have been logged out', 'success')
    return redirect(url_for('login'))

if __name__ == '__main__':
    app.run(debug=True)
