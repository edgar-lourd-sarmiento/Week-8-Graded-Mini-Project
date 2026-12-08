import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function NotFoundPage() {
  return (
    <div className="not-found">
      <h1 className="not-found__code">404</h1>
      <p className="not-found__text">This page doesn&apos;t exist.</p>
      <Button asChild className="not-found__action">
        <Link to="/">Back to menu</Link>
      </Button>
    </div>
  );
}
