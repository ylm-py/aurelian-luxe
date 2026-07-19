import { Compass } from "lucide-react";

import { EmptyState } from "@/components/common/empty-state";
import { ROUTES } from "@/constants/routes";

export default function NotFound() {
  return (
    <div className="container-luxe section-stack">
      <EmptyState
        icon={Compass}
        title="This page has wandered off"
        description="The page you're looking for doesn't exist. Let's get you back to the collection."
        actionLabel="Return to Shop"
        actionHref={ROUTES.shop}
      />
    </div>
  );
}
