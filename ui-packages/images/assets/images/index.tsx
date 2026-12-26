import _appLabBoardPreparation from './app-lab-board-preparation.png';
import _genAiBanner from './gen-ai-banner.png';
import _genAiBannerBg from './gen-ai-banner-bg.png';
import _jpsSchoolLogo from './jps-school-logo.png';
import _userAvatar from './user-avatar.png';

const appLabBoardPreparation = (
  <img src={_appLabBoardPreparation} alt="App Lab Board Preparation" />
);

const jpsSchoolLogo = (
  <img src={_jpsSchoolLogo} alt="Jakob-Preh-Schule" width="240" height="135" />
);

const userAvatar = (
  <img src={_userAvatar} alt="User avatar" width="52" height="52" />
);
const genAiBanner = <img src={_genAiBanner} alt="Gen AI Banner" />;
const genAiBannerBg = (
  <img src={_genAiBannerBg} alt="Gen AI Banner Background" />
);

export {
  appLabBoardPreparation,
  genAiBanner,
  genAiBannerBg,
  jpsSchoolLogo,
  userAvatar,
};
