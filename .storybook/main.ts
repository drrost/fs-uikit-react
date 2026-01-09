import type { StorybookConfig } from "@storybook/react-vite/dist";

const config: StorybookConfig = {
  framework: {
    name: "@storybook/react-vite",
    options: {}
  },

  stories: [
    "../src/**/*.stories.@(ts|tsx)"
  ],

  docs: {
    autodocs: true
  },

  addons: ["@storybook/addon-vitest"]
};
export default config;
