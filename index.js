if (__DEV__) {
  require("./ReactotronConfig");
}
import 'react-native-gesture-handler'
import {AppRegistry, I18nManager, LogBox} from 'react-native';
import App from './src/App';
import {name as appName} from './app.json';

const main = async () => {

  LogBox.ignoreLogs([
    'Non-serializable values were found in the navigation state',
  ]);
  I18nManager.allowRTL(false)
  AppRegistry.registerComponent(appName, () => App);
}

main()
