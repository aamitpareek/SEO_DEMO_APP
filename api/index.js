export default async (req, res) => {
//   const { reqHandler } = await import('../dist/angular-seo-test/server/server.mjs');
  const { reqHandler } = await import('../dist/angular-seo-test/server/server.mjs');
  return reqHandler(req, res);
};