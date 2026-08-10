export interface ApiSuccessResponse<T> {
    success: true;
    statusCode: number;
    message: string;
    data: T;
    meta?: Record<string, unknown>;
}

export interface ApiErrorResponse {
    success: false;
    statusCode: number;
    message: string;
    error?: string;
    errors?: unknown;
}

export type ApiResponseResult<T> =
    | ApiSuccessResponse<T>
    | ApiErrorResponse;