// src/services/FileService.ts
import axiosInstance from "../utils/AxiosInstance";

export interface UploadResponse {
  file_id: string;
  url: string;
}

export interface FileUrlResponse {
  url: string;
}

const FileService = {
  uploadPicture: (file: File): Promise<UploadResponse> => {
    const formData = new FormData();
    formData.append("file", file);

    return axiosInstance
      .post("/file/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((res) => res.data as UploadResponse);
  },

  uploadFromCrawl: (file: File): Promise<UploadResponse> => {
    const formData = new FormData();
    formData.append("file", file);

    return axiosInstance
      .post("/file/upload_from_crawl", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((res) => res.data as UploadResponse);
  },

  getFileUrl: (fileId: string) => {
    return `${axiosInstance.defaults.baseURL}/file/${fileId}`;
  },
};

export default FileService;