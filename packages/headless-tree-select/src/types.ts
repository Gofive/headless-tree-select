/**
 * Basic node structure for the tree
 */
export interface TreeNode {
  id: string;
  label: string;
  children?: TreeNode[];
  disabled?: boolean;
}

/**
 * Result object returned by onChange callback
 */
export interface TreeSelectChangeResult {
  checked: string[];
  halfChecked: string[];
}

/**
 * Props for the CheckBox component
 */
export interface CheckBoxProps {
  isChecked: boolean;
  isIndeterminate: boolean;
  node: TreeNode;
  onChange: () => void;
  className?: string;
}

/**
 * Props for the Toggle (optional) component
 */
export interface ToggleProps {
  isChecked: boolean;
  node: TreeNode;
  onToggle: () => void;
  className?: string;
}

/**
 * Props for the ToggleExpand (arrow) component
 */
export interface ToggleExpandProps {
  isExpanded: boolean;
  hasChildren: boolean;
  node: TreeNode;
  onToggle: (e?: React.MouseEvent) => void;
  className?: string;
}

/**
 * Props for the Label component
 */
export interface LabelProps {
  node: TreeNode;
  level: number;
  className?: string;
}

/**
 * Configuration for custom class names
 */
export interface TreeSelectClassNames {
  container?: string;
  item?: string;
  checkBox?: string;
  toggleExpand?: string;
  label?: string;
  toggle?: string;
}

/**
 * Main TreeSelect component props
 */
export interface TreeSelectProps {
  /** Tree data source */
  data: TreeNode[];
  /** Controlled value (checked IDs) */
  value?: string[];
  /** Callback triggered on selection change */
  onChange?: (result: TreeSelectChangeResult) => void;
  /** IDs of nodes that should be expanded by default */
  defaultExpandedIds?: string[];

  // Component Overrides
  CheckBox?: React.ComponentType<CheckBoxProps>;
  Toggle?: React.ComponentType<ToggleProps>;
  ToggleExpand?: React.ComponentType<ToggleExpandProps>;
  Label?: React.ComponentType<LabelProps>;

  // CSS Class Name Customization
  classNames?: TreeSelectClassNames;
}
