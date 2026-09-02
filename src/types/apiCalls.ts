import { SurveyCreateBody, SurveyUpdateBody } from "@/types/survey";
import { RegisterUserBody, VerifyEmailBody } from "@/types/auth";
import { ProfileCreateBody, ProfileUpdateBody, ProfilePictureBody, ProfileUpdateNotificationsBody, UpdateUserProfileBody } from "@/types/profile";
import { UserReportSubmitBody } from "@/types/userReports";

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "HEAD";

export type ApiRequestBody =
    | RegisterUserBody
    | VerifyEmailBody
    | SurveyCreateBody
    | SurveyUpdateBody
    | ProfileCreateBody
    | ProfileUpdateBody
    | ProfilePictureBody
    | ProfileUpdateNotificationsBody
    | UpdateUserProfileBody
    | UserReportSubmitBody;

export interface ApiFetchOptions {
    method?: HttpMethod;
    body?: ApiRequestBody;
    isPublic?: boolean;
}
