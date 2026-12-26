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

export let createLocalApp: LocalFolderService['createLocalApp'] =
  async function () {
    throw new Error('createLocalApp service not implemented');
  };

export let pickAppArchive: LocalFolderService['pickAppArchive'] =
  async function () {
    throw new Error('pickAppArchive service not implemented');
  };

export let unpackLocalApp: LocalFolderService['unpackLocalApp'] =
  async function () {
    throw new Error('unpackLocalApp service not implemented');
  };

export let uploadLocalFolder: LocalFolderService['uploadLocalFolder'] =
  async function () {
    throw new Error('uploadLocalFolder service not implemented');
  };

export let listBoardAppFolders: LocalFolderService['listBoardAppFolders'] =
  async function () {
    throw new Error('listBoardAppFolders service not implemented');
  };

export let downloadBoardApp: LocalFolderService['downloadBoardApp'] =
  async function () {
    throw new Error('downloadBoardApp service not implemented');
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
  createLocalApp = service.createLocalApp;
  pickAppArchive = service.pickAppArchive;
  unpackLocalApp = service.unpackLocalApp;
  uploadLocalFolder = service.uploadLocalFolder;
  listBoardAppFolders = service.listBoardAppFolders;
  downloadBoardApp = service.downloadBoardApp;
};
