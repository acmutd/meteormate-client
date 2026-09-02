import { apiFetch } from "@/utils/api/client";
import { Result } from "@/utils/types";
import {
    UserReportResponse,
    UserReportSubmitBody,
} from "@/types/userReports";

export async function submitUserReport(
    body: UserReportSubmitBody,
): Promise<Result<UserReportResponse>> {
    return apiFetch<UserReportResponse>("/api/reports/report", {
        method: "POST",
        body,
    });
}
