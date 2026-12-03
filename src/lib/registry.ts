import { registry, type RegistryItem } from './registry.generated';

export type { RegistryItem };

export const getAll = () => registry;

export const getCategories = () => {
    const map = new Map<string, number>();
    for (const { meta } of registry) map.set(meta.category, (map.get(meta.category) ?? 0) + 1);
    return [...map].map(([name, count]) => ({ name, count }));
};
