import { site } from "./site";

export async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export const yearsActive = async () => (await currentYear()) - site.foundedYear;
