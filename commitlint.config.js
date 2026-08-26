module.exports = {
  'extends': ['@commitlint/config-conventional'],
  'plugins': ['commitlint-plugin-function-rules'],
  'rules': {
    'scope-enum': [0],
    'function-rules/scope-enum': [1, 'always', (parsed) => {
        const scopes = [
          'checkstyle', 
          'commitlint',
          'config',
          'deps',
          'docker', 
          'gitlab', 
          'helm',
          'husky', 
          'maven',
          'repo',
          'sonar',
          'structurizr'
        ];

        if (!parsed.scope || scopes.some( (scope) => new RegExp('^' + scope).test(parsed.scope) )) {
          return [true];
        }
        return [false, 'scope SHOULD match (by regular expression) one of\n    ' + scopes.join(', ')];
      },
    ],
  },
};
