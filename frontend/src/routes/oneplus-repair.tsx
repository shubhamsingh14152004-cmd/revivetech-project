import { createFileRoute } from "@tanstack/react-router";
import { BrandRepairGuide, brandRepairHead } from "../components/BrandRepairGuide";

export const Route = createFileRoute("/oneplus-repair")({
  head: () => brandRepairHead("oneplus"),
  component: () => <BrandRepairGuide brand="oneplus" />,
});
