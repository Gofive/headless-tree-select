import React, { useState } from 'react';
import { TreeSelect } from 'headless-tree-select';
import type {
  TreeNode,
  TreeSelectChangeResult,
  CheckBoxProps,
  ToggleExpandProps,
  LabelProps,
} from 'headless-tree-select';
import './index.css';
import {
  CheckIcon,
  ChevronDown,
  ChevronRight,
  FolderIcon,
  Minus,
} from 'lucide-react';

// 1. Mock Data
const INITIAL_DATA: TreeNode[] = [
  {
    id: 'ent-1',
    label: 'Enterprise HQ',
    children: [
      {
        id: 'dept-1',
        label: 'R&D Center',
        children: [
          { id: 'team-1', label: 'Frontend Team' },
          { id: 'team-2', label: 'Backend Architecture' },
          { id: 'team-3', label: 'DevOps' },
        ],
      },
      {
        id: 'dept-2',
        label: 'Marketing',
        children: [
          { id: 'team-4', label: 'Global Promotion' },
          { id: 'team-5', label: 'Brand Public Relations' },
        ],
      },
    ],
  },
  {
    id: 'ent-2',
    label: 'Branch Office',
    children: [
      { id: 'dept-3', label: 'Administration' },
      { id: 'dept-4', label: 'Finance' },
    ],
  },
];

// Custom Components
const CustomCheckBox: React.FC<CheckBoxProps> = ({
  isChecked,
  isIndeterminate,
}) => (
  <div
    className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${isChecked
      ? 'bg-blue-600 border-blue-600'
      : isIndeterminate
        ? 'bg-blue-400 border-blue-400'
        : 'bg-white border-gray-300'
      }`}
  >
    {isChecked && <CheckIcon size={14} className="text-white" />}
    {isIndeterminate && <Minus size={14} className="text-white" />}
  </div>
);

const CustomToggleExpand: React.FC<ToggleExpandProps> = ({
  isExpanded,
  hasChildren,
  onToggle,
}) => {
  if (!hasChildren) return <div className="w-5" />;
  return (
    <button
      onClick={onToggle}
      className="p-1 hover:bg-gray-200 rounded transition-colors"
    >
      {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
    </button>
  );
};

const CustomLabel: React.FC<LabelProps> = ({ node }) => (
  <div className="flex items-center gap-2">
    {node.children ? (
      <FolderIcon size={16} className="text-amber-500" />
    ) : (
      <div className="w-4" />
    )}
    <span className="text-sm font-medium text-gray-700">{node.label}</span>
  </div>
);

export default function DemoApp() {
  const [result, setResult] = useState<TreeSelectChangeResult>({
    checked: [],
    halfChecked: [],
  });

  const [customResult, setCustomResult] = useState<TreeSelectChangeResult>({
    checked: [],
    halfChecked: [],
  });

  const [classNamesResult, setClassNamesResult] = useState<TreeSelectChangeResult>({
    checked: [],
    halfChecked: [],
  });

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-gray-900 border-b pb-4">
          Headless Tree Select
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* 1. Default */}
          <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold mb-2 text-gray-600">Default Styles</h2>
            <p className="text-sm text-gray-400 mb-6">
              Using built-in fallback components.
            </p>
            <div className="border rounded-lg p-2 max-h-[400px] overflow-y-auto bg-gray-50">
              <TreeSelect
                data={INITIAL_DATA}
                value={result.checked}
                onChange={setResult}
              />
            </div>
          </section>

          {/* 2. Component Customization */}
          <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold mb-2 text-blue-600">
              Component Overrides
            </h2>
            <p className="text-sm text-gray-400 mb-6">
              Injecting custom <code>CheckBox</code>, <code>Label</code>, etc.
            </p>
            <div className="border rounded-lg p-2 max-h-[400px] overflow-y-auto bg-gray-50">
              <TreeSelect
                data={INITIAL_DATA}
                value={customResult.checked}
                onChange={setCustomResult}
                CheckBox={CustomCheckBox}
                ToggleExpand={CustomToggleExpand}
                Label={CustomLabel}
              />
            </div>
          </section>

          {/* 3. ClassName Customization */}
          <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold mb-2 text-purple-600">
              Class Name Injections
            </h2>
            <p className="text-sm text-gray-400 mb-6">
              Styling with the <code>classNames</code> prop.
            </p>
            <div className="border rounded-lg p-2 max-h-[400px] overflow-y-auto bg-purple-50/30">
              <TreeSelect
                data={INITIAL_DATA}
                value={classNamesResult.checked}
                onChange={setClassNamesResult}
                classNames={{
                  item: 'hover:bg-purple-100',
                  checkBox: 'accent-purple-600',
                  label: 'font-medium text-purple-900',
                  toggleExpand: 'text-purple-400',
                }}
              />
            </div>
          </section>
        </div>

        {/* State Monitor */}
        <div className="bg-gray-900 p-6 rounded-xl shadow-md text-green-400 overflow-hidden">
          <h2 className="text-xl font-bold mb-4 text-white">Status Dashboard</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-black/50 rounded border border-gray-700">
              <h3 className="font-bold text-white mb-2">Default:</h3>
              <pre className="text-xs overflow-x-auto whitespace-pre-wrap">
                {JSON.stringify(result.checked, null, 2)}
              </pre>
            </div>
            <div className="p-4 bg-black/50 rounded border border-gray-700">
              <h3 className="font-bold text-white mb-2">Components:</h3>
              <pre className="text-xs overflow-x-auto whitespace-pre-wrap">
                {JSON.stringify(customResult.checked, null, 2)}
              </pre>
            </div>
            <div className="p-4 bg-black/50 rounded border border-gray-700">
              <h3 className="font-bold text-white mb-2">ClassNames:</h3>
              <pre className="text-xs overflow-x-auto whitespace-pre-wrap">
                {JSON.stringify(classNamesResult.checked, null, 2)}
              </pre>
            </div>
          </div>
          <button
            onClick={() => {
              setResult({ checked: [], halfChecked: [] });
              setCustomResult({ checked: [], halfChecked: [] });
              setClassNamesResult({ checked: [], halfChecked: [] });
            }}
            className="mt-6 px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded transition-colors text-sm"
          >
            Clear Selection
          </button>
        </div>
      </div>
    </div>
  );
}
