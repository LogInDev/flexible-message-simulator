import HeaderBar from '@/components/layout/HeaderBar';
import PreviewPanel from '@/components/left/PreviewPanel';
import TreeView from '@/components/middle/TreeView';
import RightPanel from '@/components/right/RightPanel';

export default function App() {
  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* 상단 헤더 */}
      <HeaderBar />
      {/* 본문 3분할: 좌 / 중 / 우 */}
      <div className="flex-1 grid grid-cols-[420px_minmax(0,1fr)_minmax(0,560px)] gap-4 p-4">
        {/* Left: Preview */}
        <div className="bg-white border rounded p-3">
          <PreviewPanel />
        </div>

        {/* Middle: Tree 전용 (세로 전체 사용) */}
        <div className="bg-white border rounded p-3">
          <TreeView />
        </div>

        {/* Right: 상단 툴바 + Inspector(속성 폼) */}
        <div className="bg-white border rounded p-0">
          <RightPanel />
        </div>
      </div>
    </div>
  )
}
