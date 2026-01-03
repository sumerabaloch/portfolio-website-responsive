const API_URL = "http://localhost:5006/api/contact";

export const sendContactMessage = async (formData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    credentials: "include", // IMPORTANT (because backend uses cookies)
    body: JSON.stringify(formData)
  });

  return response.json();
};
