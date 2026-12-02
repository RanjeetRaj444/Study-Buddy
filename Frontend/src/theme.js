import { extendTheme } from "@chakra-ui/react";

const config = {
  initialColorMode: "light",
  useSystemColorMode: false,
};

// Chakra's own global style resets <body>'s background/text color based on
// colorMode (white/gray.800), which fights with the CSS custom properties in
// index.css that actually drive this app's theming via the [data-theme]
// attribute. Overriding it to defer to our own CSS keeps every page in sync
// with the real theme toggle, instead of only the components that use
// Chakra's color mode utilities directly.
const theme = extendTheme({
  config,
  styles: {
    global: {
      body: {
        bg: "var(--color-bg)",
        color: "var(--color-text)",
      },
    },
  },
});

export default theme;
