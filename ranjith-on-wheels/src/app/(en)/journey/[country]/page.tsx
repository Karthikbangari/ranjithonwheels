import { countries, photoSrc } from "@/content/journey";
import { countriesIn } from "@/content/lang";
import { meta } from "@/content/pages";
import { CountryView } from "@/views/Country";

type Props = { params: Promise<{ country: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => countries.map(({ slug }) => ({ country: slug }));

export async function generateMetadata({ params }: Props) {
  const { country: slug } = await params;
  const country = countriesIn("en").find((each) => each.slug === slug)!;
  return meta("en", `/journey/${slug}`, country.name, `${country.headline} ${country.story[0]}`.slice(0, 190), photoSrc(slug, 0));
}
export default async function Page({ params }: Props) {
  return <CountryView lang="en" slug={(await params).country} />;
}
