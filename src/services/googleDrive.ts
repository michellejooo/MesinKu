import { getAccessToken } from './googleAuth';

export interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
  modifiedTime?: string;
  size?: string;
  webViewLink?: string;
  iconLink?: string;
  parents?: string[];
  trashed?: boolean;
}

export class DriveAuthExpiredError extends Error {
  constructor(message = 'Sesi Google Drive berakhir. Silakan masuk kembali dengan Google.') {
    super(message);
    this.name = 'DriveAuthExpiredError';
  }
}

async function requireToken(): Promise<string> {
  const token = await getAccessToken();
  if (!token) {
    throw new DriveAuthExpiredError();
  }
  return token;
}

async function handleDriveResponse(res: Response) {
  if (res.status === 401) {
    throw new DriveAuthExpiredError();
  }
  if (!res.ok) {
    let message = `Permintaan Google Drive gagal (${res.status})`;
    try {
      const errJson = await res.json();
      if (errJson?.error?.message) {
        message = errJson.error.message;
      }
    } catch {
      // ignore json parse error
    }
    throw new Error(message);
  }
  if (res.status === 204) {
    return null;
  }
  return res.json();
}

export async function listDriveFiles(options?: {
  folderId?: string;
  searchQuery?: string;
  mimeFilter?: 'all' | 'folder' | 'document' | 'image';
  pageSize?: number;
}): Promise<DriveFile[]> {
  const token = await requireToken();
  const clauses: string[] = ['trashed = false'];

  if (options?.folderId && options.folderId !== 'root-all') {
    const safeFolderId = options.folderId.replace(/'/g, "\\'");
    clauses.push(`'${safeFolderId}' in parents`);
  }

  if (options?.searchQuery && options.searchQuery.trim() !== '') {
    const safeSearch = options.searchQuery.trim().replace(/'/g, "\\'");
    clauses.push(`name contains '${safeSearch}'`);
  }

  if (options?.mimeFilter === 'folder') {
    clauses.push(`mimeType = 'application/vnd.google-apps.folder'`);
  } else if (options?.mimeFilter === 'document') {
    clauses.push(
      `(mimeType = 'application/vnd.google-apps.document' or mimeType = 'application/vnd.google-apps.spreadsheet' or mimeType = 'application/pdf' or mimeType contains 'text/')`
    );
  } else if (options?.mimeFilter === 'image') {
    clauses.push(`mimeType contains 'image/'`);
  }

  const params = new URLSearchParams({
    q: clauses.join(' and '),
    pageSize: String(options?.pageSize ?? 30),
    orderBy: 'folder,modifiedTime desc',
    fields: 'files(id,name,mimeType,modifiedTime,size,webViewLink,iconLink,parents)',
  });

  const res = await fetch(`https://www.googleapis.com/drive/v3/files?${params.toString()}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await handleDriveResponse(res);
  return data?.files ?? [];
}

export async function createDriveFolder(
  folderName: string,
  parentFolderId?: string
): Promise<DriveFile> {
  const token = await requireToken();
  const metadata: Record<string, unknown> = {
    name: folderName,
    mimeType: 'application/vnd.google-apps.folder',
  };
  if (parentFolderId && parentFolderId !== 'root-all') {
    metadata.parents = [parentFolderId];
  }

  const res = await fetch(
    'https://www.googleapis.com/drive/v3/files?fields=id,name,mimeType,modifiedTime,webViewLink',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(metadata),
    }
  );
  return handleDriveResponse(res);
}

export async function uploadDriveFile(options: {
  name: string;
  content: Blob | string;
  mimeType: string;
  parentFolderId?: string;
}): Promise<DriveFile> {
  const token = await requireToken();
  const metadata: Record<string, unknown> = {
    name: options.name,
    mimeType: options.mimeType,
  };
  if (options.parentFolderId && options.parentFolderId !== 'root-all') {
    metadata.parents = [options.parentFolderId];
  }

  const form = new FormData();
  form.append(
    'metadata',
    new Blob([JSON.stringify(metadata)], { type: 'application/json' })
  );
  const fileBlob =
    typeof options.content === 'string'
      ? new Blob([options.content], { type: options.mimeType })
      : options.content;
  form.append('file', fileBlob);

  const res = await fetch(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType,modifiedTime,size,webViewLink',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: form,
    }
  );
  return handleDriveResponse(res);
}

export async function renameDriveFile(fileId: string, newName: string): Promise<DriveFile> {
  const token = await requireToken();
  const res = await fetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?fields=id,name,mimeType,modifiedTime,size,webViewLink`,
    {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name: newName }),
    }
  );
  return handleDriveResponse(res);
}

export async function deleteDriveFile(fileId: string): Promise<void> {
  const token = await requireToken();
  const res = await fetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}`,
    {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  await handleDriveResponse(res);
}

export async function fetchDriveFileTextPreview(file: DriveFile): Promise<string> {
  const token = await requireToken();
  let url = `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(file.id)}?alt=media`;

  if (file.mimeType === 'application/vnd.google-apps.document') {
    url = `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(file.id)}/export?mimeType=text/plain`;
  } else if (file.mimeType === 'application/vnd.google-apps.spreadsheet') {
    url = `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(file.id)}/export?mimeType=text/csv`;
  }

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (res.status === 401) {
    throw new DriveAuthExpiredError();
  }
  if (!res.ok) {
    throw new Error('Pratinjau isi file ini tidak tersedia.');
  }
  const text = await res.text();
  return text.slice(0, 8000);
}
