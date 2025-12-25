// 修改后 (明确告诉 TS 这只是类型，编译后应被删除)
import type { TreeNode } from './types';

/**
 * Recursively get all descendant IDs of a node
 */
export const getAllDescendantIds = (node: TreeNode): string[] => {
  let ids: string[] = [];
  if (node.children) {
    node.children.forEach((child) => {
      ids.push(child.id);
      ids = ids.concat(getAllDescendantIds(child));
    });
  }
  return ids;
};

/**
 * Build a map of parent IDs and node info for quick lookup
 */
export const getParentMap = (nodes: TreeNode[]) => {
  const map: Record<string, { parentId: string | null; self: TreeNode }> = {};
  const traverse = (items: TreeNode[], parentId: string | null = null) => {
    items.forEach((item) => {
      map[item.id] = { parentId, self: item };
      if (item.children) traverse(item.children, item.id);
    });
  };
  traverse(nodes);
  return map;
};