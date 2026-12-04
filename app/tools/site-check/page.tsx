import GuideLinks from "@/components/kb/GuideLinks";
import SiteCheck from "@/components/tools/SiteCheck";

export default function SiteCheckPage() {
  // the guides block is rendered on the server and handed to the checker as children: plain links, no extra script
  return (
    <SiteCheck>
      <GuideLinks />
    </SiteCheck>
  );
}
