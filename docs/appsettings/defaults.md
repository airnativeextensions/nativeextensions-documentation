---
title: Defaults
sidebar_label: Defaults
---

The defaults allow you to setup some information for the user, to allow an application to
customize its behaviour to match a user's preferences. For example, units of measurement,
or refresh intervals. This storage is very similar to the SharedObject concept,
it allows you to store key-value data.

It stores information using the native "preferences" style data storage. It uses:

- Android: `SharedPreferences`
- iOS / tvOS / macOS: `NSUserDefaults`
- default: `SharedObject`


## Shared vs Scoped Defaults

Two separate `KeyValueStore` accessors are provided depending on whether you want to share defaults with the rest of your application or keep your own keys isolated:

- `AppSettings.service.defaults`: Intended for shared application-wide values that may be read or written by other SDKs, extensions, or native settings screens (for example, IAB Europe Transparency and Consent Framework / GDPR keys such as `IABTCF_TCString`).
  - **Android:** `PreferenceManager.getDefaultSharedPreferences`
  - **iOS / tvOS / macOS:** `NSUserDefaults.standardUserDefaults`
  - **Default:** `SharedObject.getLocal("shared")`
- `AppSettings.service.scopedDefaults`: Intended for your own application preferences that should stay isolated from keys stored by other libraries or extensions.
  - **Android:** `SharedPreferences` named `"dt_application_defaults"`
  - **iOS / tvOS / macOS:** `NSUserDefaults.standardUserDefaults` with keys prefixed by `dt_application_defaults.` (kept within standard defaults so no App Group entitlements are required on sandboxed macOS)
  - **Default:** `SharedObject.getLocal("dt_application_defaults")`

```actionscript
// Shared application defaults (e.g. GDPR/TCF values)
var tcString:String = AppSettings.service.defaults.getString( "IABTCF_TCString" );

// Scoped defaults isolated from other libraries
AppSettings.service.scopedDefaults.setString( "key", "value" );
```

:::note
`defaults` and `scopedDefaults` are logically separate stores — a key written to `scopedDefaults` should be read via `scopedDefaults`, not `defaults` (and avoid using keys starting with `dt_application_defaults.` directly in `defaults`).
:::


## Access

You access the defaults functionality through the `defaults` or `scopedDefaults` accessor, eg:

```actionscript
AppSettings.service.defaults.getString( "key" );
```

## Setting and Retrieving Values

Values can be stored in a series of basic types, including:

- `String`
- `Boolean`
- `Number`
- `int`
- `Object`

### String Values

String values are retrieved by using the `getString()` function specifying the `key` of the value you wish to retrieve.

For example, say you are storing a "nick name" for a user:

```actionscript
trace( "Nickname = " + AppSettings.service.defaults.getString( "nick_name" ) );
```

You set a string value by using the `setString()` function specifying the `key` and the new `value` you wish to set.

For example:

```actionscript
AppSettings.service.defaults.setString( "nick_name", "My Nick Name" );
```

### Boolean Values

Boolean values are set and retrieved using the `setBoolean` and `getBoolean` functions respectively.

For example:

```actionscript
AppSettings.service.defaults.setBoolean( "firstRun", false );
```

And to retrieve:

```actionscript
var firstRun:Boolean = AppSettings.service.defaults.getBoolean( "firstRun" );
```

### Number Values

Number values are set and retrieved using the `setNumber` and `getNumber` functions respectively.

For example:

```actionscript
AppSettings.service.defaults.setNumber( "progress", 0.36 );
```

And to retrieve:

```actionscript
var progress:Number = AppSettings.service.defaults.getNumber( "progress" );
```

### int Values

Integer values are set and retrieved using the `setInt` and `getInt` functions respectively.

For example:

```actionscript
AppSettings.service.defaults.setInt( "count", 17 );
```

And to retrieve:

```actionscript
var count:int = AppSettings.service.defaults.getInt( "count" );
```

### Object Values

Object values are set and retrieved using the `setObject` and `getObject` functions respectively.
Objects can only contain primitive types as they are internally encoded as JSON objects for storage.

For example to set an object with a few properties:

```actionscript
var value:Object = {
    test: "some string",
    number: 3
};

AppSettings.service.defaults.setObject( "test.object", value );
```

And to retrieve:

```actionscript
var value:Object = AppSettings.service.defaults.getObject( "test.object" );
if (value != null)
{
    trace( "get object : " + value.test + ":"+value.number );
}
```

A `null` value (or an empty object `{}` on Android) will be returned if there is no value set for the specified key.

### Default Values for Unset Keys

If a key has not been set (or has been removed), getters return the following fallback values:

| Method | Android | iOS / tvOS / macOS | Default (`SharedObject`) |
| --- | --- | --- | --- |
| `getString()` | `""` | `""` | `null` |
| `getBoolean()` | `false` | `false` | `false` |
| `getInt()` | `0` | `0` | `0` |
| `getNumber()` | `0` | `0` | `0` |
| `getObject()` | `{}` | `null` | `null` |

## Removing a Value

To remove a value you can call the `remove()` function and specify the key of the value you wish to remove.

```actionscript
AppSettings.service.defaults.remove( "nick_name" );
```

Once you call this the value will no longer be set in the user's defaults and any attempts to retrieve it will return invalid data.

## Saving

The values are saved periodically automatically, however if you wish to force any caching to be written to permanent storage you can call the `save()` function whenever needed.

```actionscript
AppSettings.service.defaults.save();
```

This function is useful after you have updated a series of default values or set some initialisation data on first run of your application but is not necessary.

## Changed Event

Whenever a default value is changed a `KeyValueStoreEvent.CHANGED` will be dispatched and will contain the `key` of the value that changed.

:::note
Apple platforms (iOS, tvOS, macOS) do not report which key changed in `NSUserDefaultsDidChangeNotification`, so `event.key` will always be an empty string on those platforms and listeners on both `defaults` and `scopedDefaults` may receive notifications. On Android and default platforms, change events are scoped to the store (`defaults` vs `scopedDefaults`) that was modified.
:::

```actionscript
AppSettings.service.defaults.addEventListener( KeyValueStoreEvent.CHANGED, defaults_changedHandler );

function defaults_changedHandler( event:KeyValueStoreEvent ):void
{
    trace( "defaults_changedHandler(): " + event.key );
}
```

:::info
The changed event will be fired whenever a value is changed in the underlying storage medium. Some platforms have crossover with other features so the changed event may not only be dispatched for changes through the `defaults` functionality.

For example, this can happen when values are changed through the `settings` functionality in this extension as both these features use the same underlying _Preferences_ functionality.

You may also notice values that our extensions store for state information, so you should be aware only to respond to change events for keys that you are aware of.
:::
