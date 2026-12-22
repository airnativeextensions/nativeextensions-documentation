---
title: Keychain
sidebar_label: Keychain
---

The keychain functionality is similar to the defaults however this data is stored in the users keychain encrypted storage.

Data stored here will generally survive an application reinstallation so is useful for storing critical pieces of user information.

Data is stored as strings in key/value pairs.


## Supported

Keychain storage is supported on **iOS**, **tvOS**, and **macOS** (backed by Apple's `Security.framework`). It is currently unsupported on Android and default platforms, where `isSupported` returns `false`.

To check if the keychain functionality is available on the current device you can use the `isSupported` flag:


```actionscript
if (AppSettings.service.keychain.isSupported)
{
    // Keychain functionality is supported 
}
```


## Set a value

To set a value call `set()` with the key, value, and an optional `accessGroup` (to restrict or share the item within a Keychain access group). If a value already exists for the key it will be updated.

Returns an `int` status code (`0` / `errSecSuccess` on success, or a non-zero `OSStatus` error code on failure):


```actionscript
var status:int = AppSettings.service.keychain.set( "key", value );

// Optionally specify a keychain access group:
var status:int = AppSettings.service.keychain.set( "key", value, "TEAMID.com.example.shared" );
```


## Get a value

To retrieve a value, call `get()` with the key of interest and optional `accessGroup`. Returns `null` if no value has been set:


```actionscript
var value:String = AppSettings.service.keychain.get( key );
```


## Remove a value

If you wish to completely remove or delete a key/value pair, call `remove()` with the key of interest and optional `accessGroup`. Returns an `int` status code (`0` on success):

```actionscript
var status:int = AppSettings.service.keychain.remove( key );
```


## Access Groups & Entitlements

If you pass a custom `accessGroup` to share keychain items between apps from the same developer team, you must include the `keychain-access-groups` entitlement in your application descriptor (`<iPhone><Entitlements>` on iOS/tvOS or macOS entitlements) prefixed with your Apple Team ID (e.g., `$(AppIdentifierPrefix)`):

```xml
<key>keychain-access-groups</key>
<array>
	<string>$(AppIdentifierPrefix)com.example.shared</string>
</array>
```


## Accessibility

Keychain items are stored with `kSecAttrAccessibleWhenUnlocked`. Values can only be read or written while the device is unlocked, so avoid reading or writing keychain items from background tasks when the device may be locked.


