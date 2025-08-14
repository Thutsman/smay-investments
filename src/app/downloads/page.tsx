import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function DownloadsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-3xl font-semibold">Downloads</h1>
      <p className="mt-2 text-muted-foreground">Company profile and resources.</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Company Profile</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">PDF, updated quarterly.</p>
          </CardContent>
          <CardFooter>
            <Button asChild>
              <a href="#" download>Download</a>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}


