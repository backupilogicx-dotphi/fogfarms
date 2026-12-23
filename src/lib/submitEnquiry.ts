export interface EnquiryPayload {
  name: string;
  email?: string;
  phone: string;
  subject?: string;
  message?: string;
  service?: string;
  timeslot?: string;
  date?: string;
  members?: string;
}

export const submitEnquiry = async (
  formData: EnquiryPayload
): Promise<{ success: boolean; error?: unknown }> => {
  const API_URL_1 = "https://clients.dotphi.com/seo_html/insert1.php";
  const API_URL_2 = "https://ilogicx.com/fogfarmsorganic_contact_api.php";

  const subject =
    formData.subject ||
    (formData.service
      ? `Enquiry from Fog Farms Organic - ${formData.service}`
      : "Enquiry from Fog Farms Organic");

  const messageText =
    formData.message ||
    (formData.timeslot
      ? `Callback requested for time slot: ${formData.timeslot}`
      : "NA");

  // Payload for first API (FormData)
  const payload1 = new FormData();
  payload1.append("name", formData.name || "");
  payload1.append("email", formData.email || "");
  payload1.append("phone", formData.phone || "");
  payload1.append("subject", subject);
  payload1.append("message", messageText);
  payload1.append("domain", "https://fogfarmsorganic.com/");
  payload1.append(
    "url",
    typeof window !== "undefined" ? window.location.pathname : "/"
  );
  payload1.append("project_unique_code", "fogfarms123");

  try {
    const [, emailResponse] = await Promise.all([
      // API 1: Requires FormData
      fetch(API_URL_1, {
        method: "POST",
        body: payload1,
        mode: "no-cors",
      }),
      // API 2: Requires JSON
      fetch(API_URL_2, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name || "",
          email: formData.email || "",
          phone: formData.phone || "",
          subject,
          message: messageText,
          service: formData.service || "",
          timeslot: formData.timeslot || "",
          date: formData.date || "",
          members: formData.members || "",
        }),
        mode: "cors",
      }),
    ]);

    if (!emailResponse.ok) {
      return { success: false };
    }
    const result = await emailResponse.json();
    if (result?.success !== true) {
      return { success: false };
    }

    return { success: true };
  } catch (error) {
    console.error("Form submission error:", error);
    return { success: false, error };
  }
};
