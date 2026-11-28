# ColorPicker

A HEX input with a color swatch and a macOS-inspired pencil palette.
The default palette has 48 colors in four overlapping rows.
HEX values come from the sRGB components in the macOS system file
`/System/Library/Colors/Crayons.clr/Crayons.clr`, rounded to 8 bits per channel.

```tsx
const [color, setColor] = useState('#008F00');

<ColorPicker value={color} onChange={setColor} />
```

It is also available through Input and FormItem:

```tsx
<Input
  type={InputType.COLOR_PICKER}
  value={color}
  onChange={(event) => setColor(event.target.value)}
/>
```

- Values use `#RRGGBB`; emitted values are uppercase.
- An empty string clears the color. It is different from white.
- Incomplete HEX text stays in the field without emitting an invalid value.
- Native form validation rejects incomplete or invalid HEX text.
- The swatch opens the palette; choosing a pencil closes it.
- The palette is portaled to the document body above modal dialogs.
- It follows the input on scroll and resize, opening above when needed.
- Escape, an outside click, or moving focus outside closes the palette.
- Arrow keys move between pencils; Enter or Space selects the focused color.
- A custom HEX highlights a pencil only when its color matches exactly.
- Hovering or focusing a pencil shows its macOS name and HEX below the palette.
- Colors outside the named palette display their HEX without a name.
- `disabled`, `required`, `error`, and `errorMessage` follow Input behavior.
- `label` supplies the accessible name, defaulting to `Color`.
- `palette` accepts custom `#RRGGBB` colors in display order.
  For Input or FormItem, use `typeSettings={{palette: colors}}`.
