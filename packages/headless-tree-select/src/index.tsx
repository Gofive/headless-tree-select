import React, { useMemo, useCallback, useState } from 'react';
import type {
  TreeSelectProps,
  TreeNode,
  CheckBoxProps,
  ToggleExpandProps,
  LabelProps,
} from './types';
import { getAllDescendantIds, getParentMap } from './utils';

// --- Default Components (Fallback) ---

const DefaultCheckBox: React.FC<CheckBoxProps> = ({
  isChecked,
  isIndeterminate,
  onChange,
  className,
}) => (
  <input
    type="checkbox"
    checked={isChecked}
    ref={(el) => {
      if (el) el.indeterminate = isIndeterminate;
    }}
    readOnly
    className={`cursor-pointer ${className || ''}`}
    onClick={(e) => {
      e.stopPropagation();
      onChange();
    }}
  />
);

const DefaultToggleExpand: React.FC<ToggleExpandProps> = ({
  isExpanded,
  hasChildren,
  onToggle,
  className,
}) => (
  <span
    className={`w-4 h-4 flex items-center justify-center cursor-pointer ${className || ''
      }`}
    style={{
      transition: 'transform 0.2s',
      transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)',
    }}
    onClick={onToggle}
  >
    {hasChildren && (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ width: '18px', height: '18px', color: '#9ca3af' }}
      >
        <polyline points="9 18 15 12 9 6" />
      </svg>
    )}
  </span>
);

const DefaultLabel: React.FC<LabelProps> = ({ node, className }) => (
  <span className={`text-sm select-none ${className || ''}`}>{node.label}</span>
);

// --- Main Component ---

export const TreeSelect: React.FC<TreeSelectProps> = ({
  data,
  value = [],
  onChange,
  defaultExpandedIds = [],
  CheckBox: CustomCheckBox,
  Toggle: CustomToggle,
  ToggleExpand: CustomToggleExpand,
  Label: CustomLabel,
  classNames = {},
}) => {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    new Set(defaultExpandedIds)
  );

  const selectedSet = useMemo(() => new Set(value), [value]);
  const parentMap = useMemo(() => getParentMap(data), [data]);

  const handleToggle = useCallback(
    (id: string) => {
      const nodeInfo = parentMap[id];
      if (!nodeInfo || nodeInfo.self.disabled) return;

      const newSelected = new Set(selectedSet);
      const isChecking = !selectedSet.has(id);
      const descendants = getAllDescendantIds(nodeInfo.self);

      [id, ...descendants].forEach((tId) => {
        if (isChecking) {
          newSelected.add(tId);
        } else {
          newSelected.delete(tId);
        }
      });

      let currentParentId = nodeInfo.parentId;
      while (currentParentId) {
        const parentNode = parentMap[currentParentId].self;
        const childIds = parentNode.children?.map((c) => c.id) || [];
        const allChildrenSelected = childIds.every((cid) =>
          newSelected.has(cid)
        );

        if (allChildrenSelected) {
          newSelected.add(currentParentId);
        } else {
          newSelected.delete(currentParentId);
        }
        currentParentId = parentMap[currentParentId].parentId;
      }

      const halfChecked: string[] = [];
      Object.keys(parentMap).forEach((key) => {
        const node = parentMap[key].self;
        if (node.children?.length) {
          if (!newSelected.has(node.id)) {
            const hasCheckedChild = getAllDescendantIds(node).some((dId) =>
              newSelected.has(dId)
            );
            if (hasCheckedChild) halfChecked.push(node.id);
          }
        }
      });

      onChange?.({ checked: Array.from(newSelected), halfChecked });
    },
    [selectedSet, parentMap, onChange]
  );

  const handleToggleExpand = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const renderNodes = (nodes: TreeNode[], level: number = 0) => {
    return nodes.map((node) => {
      const descendants = getAllDescendantIds(node);
      const checkedCount = descendants.filter((d) => selectedSet.has(d)).length;
      const isIndeterminate =
        checkedCount > 0 && checkedCount < descendants.length;
      const isChecked = selectedSet.has(node.id);
      const isExpanded = expandedIds.has(node.id);

      const toggle = () => handleToggle(node.id);
      const toggleExpand = (e?: React.MouseEvent) =>
        handleToggleExpand(node.id, e);

      // Components to use
      const FinalCheckBox = CustomCheckBox || DefaultCheckBox;
      const FinalToggleExpand = CustomToggleExpand || DefaultToggleExpand;
      const FinalLabel = CustomLabel || DefaultLabel;

      return (
        <React.Fragment key={node.id}>
          <div
            className={`flex items-center gap-2 py-1 hover:bg-gray-100 px-2 rounded cursor-pointer ${classNames.item || ''
              }`}
            style={{ paddingLeft: `${level * 20}px` }}
            onClick={toggle}
          >
            <FinalToggleExpand
              isExpanded={isExpanded}
              hasChildren={!!node.children?.length}
              node={node}
              onToggle={toggleExpand}
              className={classNames.toggleExpand}
            />
            <FinalCheckBox
              isChecked={isChecked}
              isIndeterminate={isIndeterminate}
              node={node}
              onChange={toggle}
              className={classNames.checkBox}
            />
            {CustomToggle && (
              <CustomToggle
                isChecked={isChecked}
                node={node}
                onToggle={toggle}
                className={classNames.toggle}
              />
            )}
            <FinalLabel
              node={node}
              level={level}
              className={classNames.label}
            />
          </div>

          {isExpanded && node.children && renderNodes(node.children, level + 1)}
        </React.Fragment>
      );
    });
  };

  return (
    <div className={`headless-tree-select ${classNames.container || ''}`}>
      {renderNodes(data)}
    </div>
  );
};
