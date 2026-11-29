import StyleDictionary from 'style-dictionary';

export async function themeCss(theme, inputs) {
  const dictionary = new StyleDictionary({
    ...inputs,
    platforms: {
      web: {
        transformGroup: 'css',
        files: [{
          destination: 'tokens.css',
          format: 'css/variables',
          options: {
            selector: theme === 'light' ? ':root' : '[data-theme="dark"]',
            showFileHeader: false,
            outputReferences: true
          }
        }]
      }
    }
  });
  const [file] = await dictionary.formatPlatform('web');
  return file.output.trim();
}
