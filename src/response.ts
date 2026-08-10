import {
    ApiSuccessResponse,
    ApiErrorResponse,
} from './types';

export class ApiResponse {

    static success<T>(
        data: T,
        message = 'Success',
        statusCode = 200,
        meta?: Record<string, unknown>
    ): ApiSuccessResponse<T> {
        return {
            success: true,
            statusCode,
            message,
            data,
            ...(meta && { meta }),
        };
    }

    static error(
        message = 'Something went wrong',
        statusCode = 500,
        error?: string,
        errors?: unknown
    ): ApiErrorResponse {
        const response: ApiErrorResponse = {
            success: false,
            statusCode,
            message,
        };

        if (error) {
            response.error = error;
        }

        if (errors !== undefined) {
            response.errors = errors;
        }

        return response;
    }
}