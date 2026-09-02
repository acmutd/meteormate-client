export type UserReportSubmitBody = {
    reportee_uid: string;
    description: string;
    screenshots: string[];
};

export type UserReportResponse = {
    message: string;
};
