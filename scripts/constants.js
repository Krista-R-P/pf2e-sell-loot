/**
 * Module id follows the Foundry package folder name so the same
 * source works as pf2e-sell-loot-dev locally and pf2e-sell-loot in releases.
 */
const pathParts = new URL(import.meta.url).pathname.split("/modules/");
export const MODULE_ID = decodeURIComponent(pathParts[1]?.split("/")[0] ?? "pf2e-sell-loot-dev");

/** @param {string} relativePath Path under the module root (e.g. templates/apps/sell.hbs) */
export function modulePath(relativePath) {
	return `modules/${MODULE_ID}/${relativePath}`;
}
