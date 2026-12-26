import {
  EventSourceHandlers,
  MandatoryUpdateList,
  UpdateCheckResult,
} from '@cloud-editor-mono/infrastructure';

export interface UpdaterService {
  newVersion(): Promise<string>;
  getCurrentVersion(): Promise<string>;
  /** The version of Arduino App Lab that this one is based on. */
  getOriginalVersion(): Promise<string>;
  checkAndApplyUpdate(): Promise<void>;
  checkBoardUpdateWailsFallback(boardUrl: string): Promise<UpdateCheckResult>;
  applyBoardUpdateWailsFallback(boardUrl: string): Promise<boolean | null>;
  getBoardUpdateLogsWailsFallback(
    boardUrl: string,
    handlers: EventSourceHandlers,
    abortController?: AbortController,
  ): Promise<void>;
  getMandatoryUpdatesList?: () => Promise<MandatoryUpdateList>;
  getReleaseImageSrc?: (tag: string) => string;
  getReleaseNotes?: (tag: string) => Promise<string>;
}
