import { describe, expect, test } from "bun:test";
import { validateProjectStep, type ProjectDetails } from "./project-validation";

const details: ProjectDetails = {
  business_name: "Morrow Coffee",
  contact_name: "Leul Eyob",
  email: "leul@morrow.coffee",
  phone: "",
  current_website: "",
  business_description: "We roast coffee for local cafes.",
};

describe("Project inquiry validation", () => {
  test("missing identity cannot continue", () => {
    expect(
      Object.keys(
        validateProjectStep(0, { ...details, business_name: "", contact_name: "", email: "" }),
      ),
    ).toEqual(["business_name", "contact_name", "email"]);
  });
  test("numbers and repeated characters are not names", () => {
    expect(
      validateProjectStep(0, { ...details, business_name: "111111", contact_name: "aaaa" }),
    ).toHaveProperty("business_name");
    expect(validateProjectStep(0, { ...details, contact_name: "aaaa" })).toHaveProperty(
      "contact_name",
    );
  });
  test("email must have a complete domain", () => {
    expect(validateProjectStep(0, { ...details, email: "leul@business" })).toHaveProperty("email");
    expect(validateProjectStep(0, details)).toEqual({});
  });
  test("optional phone must be complete if supplied", () => {
    expect(validateProjectStep(0, { ...details, phone: "123" })).toHaveProperty("phone");
    expect(validateProjectStep(0, { ...details, phone: "+1 (212) 555-0199" })).toEqual({});
  });
  test("optional website accepts a domain or none but not arbitrary text", () => {
    expect(validateProjectStep(0, { ...details, current_website: "not a website" })).toHaveProperty(
      "current_website",
    );
    for (const current_website of ["", "none", "morrow.coffee", "https://morrow.coffee/about"]) {
      expect(validateProjectStep(0, { ...details, current_website })).toEqual({});
    }
  });
  test("context needs a meaningful sentence instead of empty or repeated words", () => {
    for (const business_description of ["", "abc", "test test test"]) {
      expect(validateProjectStep(1, { ...details, business_description })).toHaveProperty(
        "business_description",
      );
    }
    expect(validateProjectStep(1, details)).toEqual({});
  });
  test("optional later steps stay optional", () => {
    for (const step of [2, 3, 4]) expect(validateProjectStep(step, details)).toEqual({});
  });
});
