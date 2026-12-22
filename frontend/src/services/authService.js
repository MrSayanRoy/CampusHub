
const API_BASE_URL = 'http://localhost:5000';

// LOGIN
export async function loginApi({ email, password }) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email.trim().toLowerCase(),
        password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: data.message || 'Login failed.',
      };
    }

    return {
      success: true,
      user: data.user,
      token: data.token,
    };

  } catch (error) {
    console.error('Login API error:', error);

    return {
      success: false,
      error: 'Cannot connect to CampusHub server.',
    };
  }
}

// REGISTER
export async function registerApi(studentData) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: studentData.fullName,
        email: studentData.email.trim().toLowerCase(),
        password: studentData.password,
        department: studentData.department,
        semester: studentData.semester,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: data.message || 'Registration failed.',
      };
    }

    return {
      success: true,
      message: data.message,
      user: data.user,
    };

  } catch (error) {
    console.error('Registration API error:', error);

    return {
      success: false,
      error: 'Cannot connect to CampusHub server.',
    };
  }
}
