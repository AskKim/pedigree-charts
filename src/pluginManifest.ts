/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the Pedigree Charts (Linebreeding Map & Descendants Poster) Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/pedigree-charts`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/pedigree-charts',
  version: '0.1.0-alpha.4',
  moduleId: 'pedigree-charts',
  kind: 'panel',
  title: 'Pedigree Charts (Linebreeding Map & Descendants Poster) Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
  "@askkim/pedigree-host",
  "@app/moduleHiderIds",
  "@domain/models",
  "@domain/pedigreeCalculator"
]),
  sourceFileCount: 4,
  sourceFiles: Object.freeze([
  "src/components/Descendants.tsx",
  "src/components/LinebreedingMap.tsx",
  "src/domain/descendantTree.ts",
  "src/domain/linebreedingMap.ts"
]),
});
