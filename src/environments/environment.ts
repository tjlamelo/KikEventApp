// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  baseUrl: 'https://api.vps.jbis.cm/',
  apiUrl: 'https://api.vps.jbis.cm/api/v1',
  googleAuthStartPath: 'oauth2/authorization/google',
  appName: 'KikEvent',
  version: '1.0.0',
  /**
   * Android: necessite android/app/google-services.json + package = applicationId.
   * Laisser false tant que Firebase n'est pas configure, sinon crash au demarrage (PushNotifications.register).
   */
  nativePushEnabled: false,
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
