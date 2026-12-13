### Already installed 
> npx @react-native-community/cli@latest init ProjectName

## STEP 1:  Install redux and async storage library
> npm i @reduxjs/toolkit react-redux redux-persist @react-native-async-storage/async-storage

 - Create Store inside src/redux/store.ts & slices for settings
 - export store a spersistor obj use in app.tsx so it firts load all key value state then shown UI & also export appDispatch type of store dispatch and rootstate as  type of store getstate
 - then create hook for useDispatch & useSelector and use type from store.ts

 -- Now wire everything in app.tsx 

  export default function App() {
    return (
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <SafeAreaProvider>
            <NavigationContainer>
              <RootNavigator />
            </NavigationContainer>
          </SafeAreaProvider>
        </PersistGate>
      </Provider>
    );
  }
## STEP 2: Create theme folder with files colors.ts, typography.ts, spacing.ts, index.ts & useTheme.ts  & utils/scale.ts also

## STEP 3: Add font in src/assets/fonts/.. same file name .ttf as mention in typography , then create
 - react-native.config.js in the project root:
 module.exports = {
    project: { ios: {}, android: {} },
    assets: ['./src/assets/fonts'],
  };

  - then run
> npx react-native-asset 
 - so it save in android folder


## STEP 4: Now add naviagtion library
>npm i @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs react-native-screens

-- add naviagtion folder and there files with wire rootNaviagtion file to app tsx inside NavigationContainer

- add icon lib 
> npm install lucide-react-native