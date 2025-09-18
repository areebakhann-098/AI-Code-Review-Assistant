import prettier from 'prettier';

export const formatCode = async (code) => {
  try {
    return prettier.format(code, {
      parser: 'babel',
      semi: true,
      singleQuote: true,
    });
  } catch (error) {
    console.error('❌ Prettier Format Error:', error.message);
    throw new Error('Invalid code, cannot format');
  }
};
