## Documentation

You can see below the API reference of this module.

### `FlatColors(r, g, b)` <sup><small><kbd>function</kbd></small></sup>

Finds the nearest flat color for rgb and hex inputs.

#### Params
- **String|Number|Array|undefined** `r`: The color as string in hex format, the *red* value or the rgb passed as array. If `undefined`, a random color will be returned.
- **Number** `g`: The green value.
- **Number** `b`: The blue value.

#### Return
- **Array** An array containing the rgb values of the flat color which was found.

### `toRgb(hex)` <sup><small><kbd>function</kbd></small></sup>

Converts a hex format color into rgb.

#### Params
- **String** `hex`: The color in the hex format.

#### Return
- **Array|null** The rgb array or null.

### `fromString(str)` <sup><small><kbd>function</kbd></small></sup>

Returns a flat color for a string input. The same string always gives the same color.

#### Params
- **String** `str`: The input string (e.g. a username).

#### Return
- **Array** An array containing the rgb values of the flat color.

