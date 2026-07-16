import { ResolverFactory } from "oxc-resolver";

/* import resolver */

export const resolver = new ResolverFactory({
  modules: [], // voluntarily ignoring "node_modules"
});
