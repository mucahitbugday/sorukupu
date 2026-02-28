type TitleType = 'Başarılı' | 'Hata' | 'Uyarı' | null;
type TypeType = 'success' | 'error' | 'warning' | 'info' | null;

interface IApiResponse {
    status: boolean;
    title?: TitleType;
    message?: string | any;
    type?: TypeType;
    data?: any | null;
}

export class APIResponse {
    status: boolean;
    title?: TitleType;
    message?: string | null;
    type?: TypeType;
    data: any | null;

    constructor(data: IApiResponse) {
        this.status = data.status;
        this.title = data.title;
        this.message = data.message;
        this.type = data.type;
        this.data = data.data ?? null;
    }

    static success(data: any, message?: string, title: TitleType = 'Başarılı'): APIResponse {
        return new APIResponse({
            status: true,
            title,
            message: message || 'İşlem başarıyla tamamlandı',
            type: 'success',
            data,
        });
    }

    static error(message: string, title: TitleType = 'Hata', data: any = null): APIResponse {
        return new APIResponse({
            status: false,
            title,
            message,
            type: 'error',
            data,
        });
    }

    static warning(message: string, title: TitleType = 'Uyarı', data: any = null): APIResponse {
        return new APIResponse({
            status: false,
            title,
            message,
            type: 'warning',
            data,
        });
    }

    static info(message: string, data: any = null): APIResponse {
        return new APIResponse({
            status: true,
            title: null,
            message,
            type: 'info',
            data,
        });
    }
}
