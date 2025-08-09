import React from 'react'
import Inspector from '@/components/right/Inspector';

export default function RightPanel() {
    const openJsonModal = () => {
        alert('View as JSON')
    };

    return (
        <div className="h-full flex flex-col">
            {/* 상단 툴바 */}
            <div className="p-2 border-b flex items-center justify-between">
                <div className="text-sm font-medium">Properties</div>
                <button
                    className="px-3 py-1 border rounded text-sm hover:bg-gray-50"
                    onClick={openJsonModal}
                >
                    View as JSON
                </button>
            </div>

            {/* 속성 편집 폼 (Inspector) */}
            <div className="flex-1 overflow-auto p-3">
                <Inspector />
            </div>
        </div>
    )
}
