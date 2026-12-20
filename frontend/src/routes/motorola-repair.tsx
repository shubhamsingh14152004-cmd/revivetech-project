import { createFileRoute } from "@tanstack/react-router";
import { BrandRepairGuide, brandRepairHead } from "../components/BrandRepairGuide";

export const Route = createFileRoute("/motorola-repair")({
  head: () => brandRepairHead("motorola"),
  component: () => <BrandRepairGuide brand="motorola" />,
});
