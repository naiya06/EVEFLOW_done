export const errorHandler = (error) => {
  if (error.response) {
    // Server error response
    return {
      status: error.response.status,
      message: error.response.data.message || 'Server error'
    };
  } else if (error.request) {
    // No response from server
    return {
      status: 503,
      message: 'Network error'
    };
  } else {
    // Other errors
    return {
      status: 500,
      message: error.message
    };
  }
}; 