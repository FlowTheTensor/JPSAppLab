import { LocalFolderService } from './local-folder-service.type';

export let pickLocalFolder: LocalFolderService['pickLocalFolder'] =
  async function () {
    throw new Error('pickLocalFolder service not implemented');
  };

export let getRecentLocalFolders: LocalFolderService['getRecentLocalFolders'] =
  async function () {
    throw new Error('getRecentLocalFolders service not implemented');
  };

export let openLocalFolder: LocalFolderService['openLocalFolder'] =
  async function () {
    throw new Error('openLocalFolder service not implemented');
  };

export let listLocalFolder: LocalFolderService['listLocalFolder'] =
  async function () {
    throw new Error('listLocalFolder service not implemented');
  };

export let readLocalFile: LocalFolderService['readLocalFile'] =
  async function () {
    throw new Error('readLocalFile service not implemented');
  };

export let writeLocalFile: LocalFolderService['writeLocalFile'] =
  async function () {
    throw new Error('writeLocalFile service not implemented');
  };

export let overwriteLocalFile: LocalFolderService['overwriteLocalFile'] =
  async function () {
    throw new Error('overwriteLocalFile service not implemented');
  };

export let createLocalPath: LocalFolderService['createLocalPath'] =
  async function () {
    throw new Error('createLocalPath service not implemented');
  };

export let renameLocalPath: LocalFolderService['renameLocalPath'] =
  async function () {
    throw new Error('renameLocalPath service not implemented');
  };

export let removeLocalPath: LocalFolderService['removeLocalPath'] =
  async function () {
    throw new Error('removeLocalPath service not implemented');
  };

export const setLocalFolderService = (service: LocalFolderService): void => {
  pickLocalFolder = service.pickLocalFolder;
  getRecentLocalFolders = service.getRecentLocalFolders;
  openLocalFolder = service.openLocalFolder;
  listLocalFolder = service.listLocalFolder;
  readLocalFile = service.readLocalFile;
  writeLocalFile = service.writeLocalFile;
  overwriteLocalFile = service.overwriteLocalFile;
  createLocalPath = service.createLocalPath;
  renameLocalPath = service.renameLocalPath;
  removeLocalPath = service.removeLocalPath;
};
