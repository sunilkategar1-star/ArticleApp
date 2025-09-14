This is a new [**React Native**](https://reactnative.dev) project, bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.



# Features: CRUD & Sync

## Business & Article Management (CRUD)

- **Create**: Add new businesses and articles using the Add screens.
- **Read**: View all businesses and their articles in the list screens.
- **Update**: Edit any business or article by tapping the Edit button.
- **Delete**: Remove any business or article by tapping the Delete button.

All operations are performed locally and are available offline. Data is persisted on the device.

# RxDB, Offline-First, and CouchDB Sync

## How Offline Functionality is Handled

- The app uses [RxDB](https://rxdb.info/) as a local database, with [SQLite](https://github.com/andpor/react-native-sqlite-storage) as the storage engine for React Native.
- All CRUD operations (create, read, update, delete) for Businesses and Articles are performed locally and are available offline.
- Data is persisted on the device and will be available even if the app is closed or the device is offline.


## How CouchDB Sync is Configured and Used

- RxDB supports replication with CouchDB using the [CouchDB Replication Plugin](https://rxdb.info/replication-couchdb.html).
- When the device is online, RxDB will sync local changes to a remote CouchDB server and pull remote changes to the device.
- The sync is live and retry-enabled, so it will automatically resume when connectivity is restored.

### Setup Instructions

1. **Set your CouchDB server URL**
	- Open `src/db/index.ts` and set your CouchDB URL:
	  ```ts
	  const COUCHDB_URL = 'https://your-couchdb-server-url/articleappdb/';
	  ```
2. **Enable replication for each collection**
	- Add this after your collections are created:
	  ```ts
	  db.businesses.syncCouchDB({ url: COUCHDB_URL + 'businesses/', live: true, retry: true });
	  db.articles.syncCouchDB({ url: COUCHDB_URL + 'articles/', live: true, retry: true });
	  ```
3. **Create databases in CouchDB**
	- Make sure `businesses` and `articles` databases exist in your CouchDB server and your user has read/write permissions.

For more details, see the [RxDB Replication Docs](https://rxdb.info/replication-couchdb.html).

## Key Learning Resources

- [RxDB Official Docs](https://rxdb.info/)
- [RxDB in React Native using SQLite](https://rxdb.info/rx-storage-sqlite.html)
- [CouchDB Setup Guide](https://docs.couchdb.org/en/stable/setup/index.html)
- [RxDB Replication with CouchDB](https://rxdb.info/replication-couchdb.html)
- [PouchDB Sync Protocol](https://pouchdb.com/guides/replication.html)

---
