export type DocumentStatus = "clean" | "dirty";

export type DocumentModel = {
    id: string;
    content: string;
    version: number;
    updatedAt: number;
    status: DocumentStatus;
};
