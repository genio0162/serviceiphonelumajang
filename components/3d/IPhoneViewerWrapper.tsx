'use client'

import dynamic from 'next/dynamic'

const IPhoneViewer = dynamic(() => import('./IPhoneViewer'), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 bg-black z-[9999] flex flex-col justify-center items-center">
      <i className="fab fa-apple text-6xl mb-6 text-white" />
      <div className="apple-loader mb-4" />
      <div className="text-[10px] tracking-[0.3em] text-gray-500 font-mono">
        LOADING 3D MODELS...
      </div>
    </div>
  ),
})

export default function IPhoneViewerWrapper() {
  return <IPhoneViewer />
}
