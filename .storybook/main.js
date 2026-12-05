const config = {
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: '@storybook/react-vite',
  stories: ['./docs/*.mdx', '../components/**/*.stories.jsx'],
};

export default config;
