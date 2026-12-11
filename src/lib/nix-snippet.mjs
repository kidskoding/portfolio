const STARTS_WITH_BINDING = /^\s*[\w.'"-]+\s*=/;

export function nixSnippet() {
  return {
    name: 'nix-snippet',
    preprocess(code, options) {
      if (options.lang !== 'nix') return;
      const firstLine = code.split('\n').find((line) => line.trim() && !line.trim().startsWith('#')) ?? '';
      options.grammarContextCode = STARTS_WITH_BINDING.test(firstLine) ? '{\n' : undefined;
    },
  };
}
