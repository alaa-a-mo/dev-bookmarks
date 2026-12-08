"use server";

import { revalidatePath } from "next/cache";
import { addResource } from "./resources";
import { redirect } from "next/navigation";

function isInvalidText(text) {
  return typeof text !== "string" || text.trim() === "";
}

export async function addNewResource(prevState, formData) {
  const newResource = {
    category: formData.get("category"),
    description: formData.get("description"),
    domain: formData.get("domain"),
    title: formData.get("title"),
    url: formData.get("url"),
  };

  if (
    isInvalidText(newResource.category) ||
    isInvalidText(newResource.description) ||
    isInvalidText(newResource.domain) ||
    isInvalidText(newResource.title) ||
    isInvalidText(newResource.url)
  ) {
    return {
      message: "Invalid input",
      values: newResource,
    };
  }

  try {
    const url = new URL(newResource.url);

    if (!["http:", "https:"].includes(url.protocol)) {
      throw new Error("Invalid URL protocol");
    }
  } catch {
    return {
      message: "Please enter a valid HTTP or HTTPS URL.",
      values: newResource,
    };
  }

  await addResource(newResource);

  revalidatePath("/resources");
  revalidatePath("/");
  redirect("/resources");
}
