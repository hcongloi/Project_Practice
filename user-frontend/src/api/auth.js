import axiosInstance from "./axios";

export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem("token", token);
  } else {
    localStorage.removeItem("token");
  }
};

export const getAuthToken = () => {
  return localStorage.getItem("token");
};

export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

export const registerUser = async (data) => {
  try {
    const response = await axiosInstance.post("/register", data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : error.message;
  }
};

// export const loginUser = async (username, password) => {
//   try {
//     const formData = new URLSearchParams();
//     formData.append("username", username);
//     formData.append("password", password);

//     const response = await axiosInstance.post("/login", formData, {
//       headers: {
//         "Content-Type": "application/x-www-form-urlencoded",
//       },
//     });
//     setAuthToken(response.data.access_token);
//     return response.data;
//   } catch (error) {
//     throw error.response ? error.response.data : error.message;
//   }
// };
export const loginUser = async (username, password) => {
  try {
    const formData = new URLSearchParams();
    formData.append("username", username);
    formData.append("password", password);

    const response = await axiosInstance.post("/login", formData, {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    });

    // Extract token and type
    // const { access_token, token_type } = response.data;
    // const fullToken = `${token_type} ${access_token}`;
    const fullToken = `${response.data.access_token}`;

    // Save and apply immediately
    setAuthToken(fullToken);

    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : error.message;
  }
};

export const logoutUser = () => {
  setAuthToken(null);
  window.location.href = "/login";
};

export const getCurrentUser = async () => {
  try {
    const response = await axiosInstance.get("/users/me/");
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : error.message;
  }
};

export const getAllUsers = async (skip = 0, limit = 100) => {
  try {
    const response = await axiosInstance.get("/users/", {
      params: { skip, limit },
    });
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : error.message;
  }
};

export const updateUser = async (userId, updateData) => {
  try {
    const response = await axiosInstance.put(`/users/${userId}`, updateData);
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : error.message;
  }
};

export const deleteUser = async (userId) => {
  try {
    const response = await axiosInstance.delete(`/users/${userId}`);
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : error.message;
  }
};

export const verifyEmail = async (data) => {
  try {
    const response = await axiosInstance.post("/verify-email", data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : error.message;
  }
};

export const requestResetPassword = async (data) => {
  try {
    const response = await axiosInstance.post("/request-password-reset", data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : error.message;
  }
};

export const resetPassword = async (data) => {
  try {
    const response = await axiosInstance.post("/reset-password", data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : error.message;
  }
};

export const getUserById = async (userId) => {
  try {
    const response = await axiosInstance.get(`/users/${userId}`);
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : error.message;
  }
};

export const getAllEmailTemplates = async () => {
  try {
    const response = await axiosInstance.get("/email-templates/");
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : error.message;
  }
};

export const getEmailTemplateByName = async (templateName) => {
  try {
    const response = await axiosInstance.get(
      `/email-templates/${templateName}`
    );
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : error.message;
  }
};

export const createEmailTemplate = async (templateData) => {
  try {
    const response = await axiosInstance.post(
      "/email-templates/",
      templateData
    );
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : error.message;
  }
};

export const updateEmailTemplate = async (templateName, templateData) => {
  try {
    const response = await axiosInstance.put(
      `/email-templates/${templateName}`,
      templateData
    );
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : error.message;
  }
};

export const deleteEmailTemplate = async (templateName) => {
  try {
    const response = await axiosInstance.delete(
      `/email-templates/${templateName}`
    );
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : error.message;
  }
};

export const sendEmailUsingTemplate = async (templateData) => {
  try {
    const response = await axiosInstance.post(
      "/email-templates/send-test",
      templateData
    );
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : error.message;
  }
};
