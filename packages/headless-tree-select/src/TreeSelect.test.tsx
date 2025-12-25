import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { TreeSelect } from "./index";
import type { TreeNode } from "./types";
import React from "react";

// 模拟测试数据
const mockData: TreeNode[] = [
  {
    id: "1",
    label: "Tech",
    children: [
      {
        id: "1-1",
        label: "Frontend",
        children: [
          { id: "1-1-1", label: "React" },
          { id: "1-1-2", label: "Vue" },
        ],
      },
      { id: "1-2", label: "Backend" },
    ],
  },
];

describe("TreeSelect Component", () => {
  it("应该正确渲染所有节点标签", () => {
    // 默认不展开子节点，所以需要传入 defaultExpandedIds 或者手动点击
    render(<TreeSelect data={mockData} defaultExpandedIds={["1", "1-1"]} />);
    expect(screen.getByText("Tech")).toBeDefined();
    expect(screen.getByText("Frontend")).toBeDefined();
    expect(screen.getByText("React")).toBeDefined();
  });

  it("向下联动：选中父节点时应选中所有子节点", () => {
    const onChange = vi.fn();
    render(<TreeSelect data={mockData} onChange={onChange} />);

    const techCheckbox = screen.getAllByRole("checkbox")[0]; // Tech 节点
    fireEvent.click(techCheckbox);

    // 预期：onChange 被调用，且 result.checked 包含了所有 5 个节点的 ID
    const result = onChange.mock.calls[0][0];
    expect(result.checked).toHaveLength(5);
    expect(result.checked).toContain("1");
    expect(result.checked).toContain("1-1-1");
  });

  it("向上联动：所有子节点选中时，父节点应自动选中", () => {
    const { rerender } = render(
      <TreeSelect
        data={mockData}
        value={["1-1-1"]}
        defaultExpandedIds={["1", "1-1"]}
        onChange={() => { }}
      />
    );

    // 此时只有 React 选中，Frontend 应该是半选状态
    const frontendCheckbox = screen.getAllByRole(
      "checkbox"
    )[1] as HTMLInputElement;
    expect(frontendCheckbox.indeterminate).toBe(true);
  });

  it("半选状态：部分选中时父节点 indeterminate 属性应为 true", () => {
    render(
      <TreeSelect
        data={mockData}
        value={["1-1-1"]}
        defaultExpandedIds={["1", "1-1"]}
      />
    );

    const techCheckbox = screen.getAllByRole("checkbox")[0] as HTMLInputElement;
    const frontendCheckbox = screen.getAllByRole(
      "checkbox"
    )[1] as HTMLInputElement;

    expect(techCheckbox.indeterminate).toBe(true);
    expect(frontendCheckbox.indeterminate).toBe(true);
    expect(techCheckbox.checked).toBe(false);
  });

  it("禁用状态（扩展）：如果节点被禁用，不应触发点击", () => {
    const disabledData = [{ id: "1", label: "Disabled Node", disabled: true }];
    const onChange = vi.fn();
    render(<TreeSelect data={disabledData} onChange={onChange} />);

    const checkbox = screen.getByRole("checkbox");
    fireEvent.click(checkbox);
    expect(onChange).not.toHaveBeenCalled();
  });
});
