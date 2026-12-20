import { createFileRoute } from "@tanstack/react-router";
import { BrandRepairGuide, brandRepairHead } from "../components/BrandRepairGuide";

export const Route = createFileRoute("/oppo-repair")({
  head: () => brandRepairHead("oppo"),
  component: () => <BrandRepairGuide brand="oppo" />,
});
