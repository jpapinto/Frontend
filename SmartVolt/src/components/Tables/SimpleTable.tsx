import React, { useState } from "react";
import { FaSort, FaSortDown, FaSortUp } from "react-icons/fa";

export interface CollumnDefinition {
  name: string;
  sortable: boolean;
  icon?: React.ReactNode;
  initialSortDirection?: "asc" | "desc";
}

interface SimpleTableProps {
  columns: CollumnDefinition[];
  rows: React.ReactNode[][];
  onSort?: (columnIndex: number, direction: "asc" | "desc") => void;
}

export default function SimpleTable({
  columns,
  rows,
  onSort,
}: SimpleTableProps) {
  const [activeSort, setActiveSort] = useState<{
    columnIndex: number;
    direction: "asc" | "desc";
  }>(() => {
    let initialIndex = columns.findIndex((col) => typeof col.initialSortDirection !== "undefined");
    if (initialIndex === -1) {
      initialIndex = columns.findIndex((col) => col.sortable);
    }
    return initialIndex !== -1
      ? { columnIndex: initialIndex, direction: columns[initialIndex].initialSortDirection || "asc" }
      : { columnIndex: -1, direction: "asc" };
  });

  const handleSortClick = (index: number) => {
    if (!columns[index].sortable) return;
    const newDirection = activeSort.columnIndex === index && activeSort.direction === "asc" ? "desc" : "asc";
    setActiveSort({ columnIndex: index, direction: newDirection });
    if (onSort) onSort(index, newDirection);
  };

  return (
    <div className="relative overflow-x-auto rounded-lg shadow-md">
      <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400" data-testid="simple-table">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
          <tr>
            {columns.map((col, index) => (
              <th
                key={index}
                scope="col"
                className="px-6 py-3 cursor-pointer text-center"
                onClick={() => handleSortClick(index)}
              >
                <div className="flex items-center justify-center gap-2">
                  {col.icon && <span className="mr-1 text-lg">{col.icon}</span>}
                  <span>{col.name}</span>
                  {col.sortable && (
                    <>
                      {activeSort.columnIndex === index ? (
                        activeSort.direction === "asc" ? <FaSortUp /> : <FaSortDown />
                      ) : (
                        <FaSort />
                      )}
                    </>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200"
            >
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="px-6 py-4 text-center font-medium text-gray-900 whitespace-nowrap dark:text-white">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
