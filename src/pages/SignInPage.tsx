import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function SignInPage() {
  const { t } = useTranslation();

  return (
    <div className="mx-auto max-w-md py-6">
      <Card>
        <CardHeader className="space-y-2">
          <Badge variant="secondary" className="w-fit gap-1.5">
            <Lock className="size-3.5" />
            <span>{t("common.phase2Title")}</span>
          </Badge>
          <CardTitle className="text-xl font-bold text-primary">{t("nav.signIn")}</CardTitle>
          <CardDescription>{t("common.phase2Notice")}</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline" className="min-h-11 w-full gap-2" render={<Link to="/" />}>
            <ArrowLeft className="size-4" />
            <span>{t("common.backHome")}</span>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
