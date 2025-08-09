import React from 'react'

export default function Inspector() {
    return (
        <div className="text-sm text-gray-700 space-y-4">
            <div className="font-medium text-gray-900">Properties 편집</div>

            {/* 섹션 제목만 있는 자리표시자 */}
            <Section title="Offset" />
            <Section title="Padding" />
            <Section title="Size / Layout" />
            <Section title="Typography" />
            <Section title="Actions" />
        </div>
    );
}

function Section({ title }) {
    return (
        <div className="border rounded p-3 bg-white">
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                {title}
            </div>
            <div className="mt-2 text-xs text-gray-400">
                입력폼 연결
            </div>
        </div>
    )
}