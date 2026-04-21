import { Client } from "@notionhq/client";
import type { NotionPost, Pillar } from "@/types/post";

const notion = new Client({ auth: process.env.NOTION_TOKEN });

type AnyProp = Record<string, unknown> | undefined;

function richText(prop: AnyProp): string {
  const p = prop as { rich_text?: Array<{ plain_text?: string }> } | undefined;
  if (!p?.rich_text) return "";
  return p.rich_text.map((r) => r.plain_text ?? "").join("").trim();
}

function title(prop: AnyProp): string {
  const p = prop as { title?: Array<{ plain_text?: string }> } | undefined;
  if (!p?.title) return "";
  return p.title.map((r) => r.plain_text ?? "").join("").trim();
}

function selectValue(prop: AnyProp): string | null {
  const p = prop as { select?: { name?: string } | null } | undefined;
  return p?.select?.name ?? null;
}

function dateValue(prop: AnyProp): string | null {
  const p = prop as { date?: { start?: string } | null } | undefined;
  return p?.date?.start ?? null;
}

function numberValue(prop: AnyProp): number | null {
  const p = prop as { number?: number | null } | undefined;
  return p?.number ?? null;
}

function mapPage(page: { id: string; properties: Record<string, unknown> }): NotionPost {
  const props = page.properties;
  const pillarRaw = selectValue(props["Pillar"] as AnyProp);
  const pillar = (["Education", "Proof", "Authority", "Pain", "Brand"].includes(
    pillarRaw ?? ""
  )
    ? (pillarRaw as Pillar)
    : null);

  return {
    id: page.id,
    title: title(props["Title"] as AnyProp),
    coverText: richText(props["Cover Text"] as AnyProp),
    coverVisualPrompt: richText(props["Cover Visual Prompt"] as AnyProp),
    feedCaption: richText(props["Feed Caption"] as AnyProp),
    hashtags: richText(props["Hashtags"] as AnyProp),
    pillar,
    postTime: richText(props["Post Time"] as AnyProp),
    slides: {
      slide2Text: richText(props["Slide 2 Text"] as AnyProp),
      slide3Text: richText(props["Slide 3 Text"] as AnyProp),
      slide4Text: richText(props["Slide 4 Text"] as AnyProp),
      slide5Text: richText(props["Slide 5 Text"] as AnyProp),
      slide6Text: richText(props["Slide 6 Text"] as AnyProp),
      slide2VisualPrompt: richText(props["Slide 2 Visual Prompt"] as AnyProp),
      slide3VisualPrompt: richText(props["Slide 3 Visual Prompt"] as AnyProp),
      slide4VisualPrompt: richText(props["Slide 4 Visual Prompt"] as AnyProp),
      slide5VisualPrompt: richText(props["Slide 5 Visual Prompt"] as AnyProp),
      slide6VisualPrompt: richText(props["Slide 6 Visual Prompt"] as AnyProp),
    },
    ctaSlideText: richText(props["CTA Slide Text"] as AnyProp),
    status: selectValue(props["Status"] as AnyProp) ?? "",
    date: dateValue(props["Date"] as AnyProp),
    day: numberValue(props["Day"] as AnyProp),
  };
}

export async function fetchDraftPosts(): Promise<NotionPost[]> {
  const databaseId = process.env.NOTION_DB_ID;
  if (!databaseId) throw new Error("NOTION_DB_ID missing");

  const res = await notion.databases.query({
    database_id: databaseId,
    filter: {
      property: "Status",
      select: { equals: "Draft" },
    },
    sorts: [{ property: "Day", direction: "ascending" }],
    page_size: 100,
  });

  return res.results
    .filter((r): r is typeof r & { properties: Record<string, unknown> } =>
      "properties" in r
    )
    .map((r) => mapPage(r as { id: string; properties: Record<string, unknown> }));
}
