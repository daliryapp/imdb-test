export interface ISuccessResponse<T> {
    data: T;
    message: { code: number; message: string };
}
