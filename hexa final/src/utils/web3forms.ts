// ============================================================
// 🔑  REPLACE THE KEY BELOW WITH YOUR OWN WEB3FORMS ACCESS KEY
//     Get one free at https://web3forms.com
// ============================================================
export const WEB3FORMS_ACCESS_KEY = "a76af5ee-9d88-43df-a06c-4c9ed1e89bac";

export interface Web3FormsPayload {
  [key: string]: string;
}

export interface Web3FormsResult {
  success: boolean;
  message: string;
}

export async function submitWeb3Form(
  data: Web3FormsPayload
): Promise<Web3FormsResult> {
  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        ...data,
      }),
    });

    const result = await response.json();

    if (result.success) {
      return { success: true, message: result.message || "Form submitted successfully!" };
    }
    return { success: false, message: result.message || "Something went wrong. Please try again." };
  } catch {
    return { success: false, message: "Network error. Please check your connection and try again." };
  }
}
