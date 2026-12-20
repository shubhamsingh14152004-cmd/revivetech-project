import { createFileRoute } from "@tanstack/react-router";
import { BrandRepairGuide, brandRepairHead } from "../components/BrandRepairGuide";

export const Route = createFileRoute("/google-pixel-repair")({
  head: () => brandRepairHead("google-pixel"),
  component: () => <BrandRepairGuide brand="google-pixel" />,
});
