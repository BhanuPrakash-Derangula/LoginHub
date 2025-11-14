// Reusable async function for AJAX
async function apiCall(options) {
    try {
        return await $.ajax(options);
    } catch (err) {
        console.error("API Error:", err);
        throw err;
    }
}

// LOGIN API
async function loginUser(data) {
    return await apiCall({
        url: "http://localhost:5000/api/login",
        method: "POST",
        data: data
    });
}

// SIGNUP API
async function signupUser(data) {
    return await apiCall({
        url: "http://localhost:5000/api/signup",
        method: "POST",
        data: data
    });
}

// FETCH USER DETAILS
async function getUserData() {
    return await apiCall({
        url: "http://localhost:5000/api/user",
        method: "GET"
    });
}
