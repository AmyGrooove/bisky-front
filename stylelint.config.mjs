const stylelintConfig = {
  extends: ['stylelint-config-standard-scss'],
  overrides: [
    {
      files: ['**/*.module.scss'],
      rules: {
        'selector-max-type': 0,
      },
    },
  ],
  rules: {
    'at-rule-empty-line-before': null,
    'custom-property-empty-line-before': null,
    'declaration-empty-line-before': null,
    'selector-class-pattern': null,
    'function-name-case': null,
    'custom-property-pattern': null,
    'keyframes-name-pattern': null,
    'value-keyword-case': null,
    'scss/at-function-pattern': null,
    'scss/at-mixin-argumentless-call-parentheses': 'always',
    'scss/at-mixin-pattern': null,
    'scss/dollar-variable-pattern': null,
    'scss/operator-no-newline-after': null,
  },
}

export default stylelintConfig
