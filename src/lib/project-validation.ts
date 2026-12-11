export type ProjectDetails = {
  business_name: string;
  contact_name: string;
  email: string;
  phone: string;
  current_website: string;
  business_description: string;
};

export type ProjectErrors = Partial<Record<keyof ProjectDetails, string>>;

function meaningfulName(value: string) {
  const letters = value.trim().replace(/[^\p{L}]/gu, "");
  return letters.length >= 2 && !/^(.)\1+$/u.test(letters.toLowerCase());
}

export function validateProjectStep(step: number, form: ProjectDetails): ProjectErrors {
  const errors: ProjectErrors = {};
  if (step === 0) {
    if (!meaningfulName(form.business_name))
      errors.business_name = "Enter your business name, not numbers or repeated characters.";
    if (!meaningfulName(form.contact_name))
      errors.contact_name = "Enter your name so we know who to contact.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(form.email.trim()))
      errors.email = "Enter a complete email address, such as name@business.com.";
    if (form.phone.trim() && !/^[+\d\s().-]+$/.test(form.phone.trim()))
      errors.phone = "Enter a phone number or leave this optional field blank.";
    else if (form.phone.trim() && form.phone.replace(/\D/g, "").length < 7)
      errors.phone = "Enter a complete phone number or leave it blank.";
    const website = form.current_website.trim();
    if (website && !/^(none|n\/a)$/i.test(website)) {
      try {
        const url = new URL(/^https?:\/\//i.test(website) ? website : `https://${website}`);
        if (!/^https?:$/.test(url.protocol) || !/^[\w-]+(?:\.[\w-]+)+$/.test(url.hostname))
          throw new Error("Invalid website");
      } catch {
        errors.current_website =
          "Enter a website address, or leave it blank if you don't have one.";
      }
    }
  }
  if (step === 1) {
    const description = form.business_description.trim();
    const words = description.match(/[\p{L}\p{N}]+/gu) ?? [];
    if (
      description.length < 12 ||
      words.length < 3 ||
      new Set(words.map((word) => word.toLowerCase())).size < 3
    ) {
      errors.business_description =
        "Add a short sentence about what your business offers and who it serves.";
    }
  }
  return errors;
}
