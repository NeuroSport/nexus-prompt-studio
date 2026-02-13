import { AlertTriangle, CheckCircle, Info, Zap } from "lucide-react";
import { AUDIT_RULES, AuditIssue } from "@/data/wizard-data";
import { PromptSystem } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface PromptAuditorProps {
    system: PromptSystem;
    values: Record<string, string>;
}

export function PromptAuditor({ system, values }: PromptAuditorProps) {
    // Determine which rules to apply
    let issues: AuditIssue[] = [];

    if (system === 'ROCKET') {
        issues = AUDIT_RULES.checkRocket(values);
    } else {
        issues = AUDIT_RULES.checkGeneric(values);
    }

    // Calculate Score
    // Base score 100
    // -20 for errors
    // -10 for warnings
    // -5 for info
    let score = 100;
    issues.forEach(issue => {
        if (issue.severity === 'error') score -= 20;
        if (issue.severity === 'warning') score -= 10;
        if (issue.severity === 'info') score -= 5;
    });
    score = Math.max(0, score);

    // Determine color based on score
    let scoreColor = "bg-green-500";
    let scoreText = "text-green-600";
    if (score < 80) { scoreColor = "bg-yellow-500"; scoreText = "text-yellow-600"; }
    if (score < 50) { scoreColor = "bg-red-500"; scoreText = "text-red-600"; }

    return (
        <Card className="border-muted bg-muted/20">
            <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                        <Zap className={`h-4 w-4 ${scoreText}`} />
                        Fuerza del Prompt
                    </CardTitle>
                    <span className={`text-lg font-bold ${scoreText}`}>{score}%</span>
                </div>
                <Progress value={score} className={`h-2 ${scoreColor}`} />
            </CardHeader>
            <CardContent className="space-y-3 pt-2">
                {issues.length === 0 ? (
                    <div className="flex items-center gap-2 text-sm text-green-700">
                        <CheckCircle className="h-4 w-4" />
                        <span>Prompt profesional y listo para usar.</span>
                    </div>
                ) : (
                    issues.map((issue, index) => (
                        <div key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                            {issue.severity === 'error' ? (
                                <AlertTriangle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                            ) : issue.severity === 'warning' ? (
                                <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                            ) : (
                                <Info className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
                            )}
                            <span className={issue.severity === 'error' ? 'text-red-600 font-medium' : ''}>
                                {issue.message}
                            </span>
                        </div>
                    ))
                )}
            </CardContent>
        </Card>
    );
}
