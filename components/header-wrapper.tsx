import { draftMode } from "next/headers";
import { performRequest } from "@/lib/datocms";
import NAVBAR_QUERY from "@/lib/queries/navbar";
import { NavbarQueryResponse } from "@/lib/types/navbar";
import Header from "./header";

export default async function HeaderWrapper() {
  const { isEnabled } = await draftMode();

  let navElements: Array<{
    label: string;
    slug: string;
    arrowSymbol: boolean;
  }> = [];
  try {
    const navbarData = (await performRequest(NAVBAR_QUERY, {
      includeDrafts: isEnabled,
    })) as NavbarQueryResponse;

    if (navbarData.navbar.navElement) {
      navElements = navbarData.navbar.navElement;
    }
  } catch {
  }

  return <Header navElements={navElements} />;
}
