'use client'

import { RotateCcw, ZoomIn, ZoomOut } from 'lucide-react'
import Image from 'next/image'
import { TransformComponent, TransformWrapper } from 'react-zoom-pan-pinch'

const controlClass =
  'border-border text-ink hover:border-primary hover:text-primary inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border bg-background px-4 text-sm font-semibold transition-colors'

export default function Diagram() {
  return (
    <TransformWrapper>
      {({ resetTransform, zoomIn, zoomOut }) => (
        <div className="bg-surface rounded-[2rem] p-3 sm:p-5 lg:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 px-1 pb-4 sm:px-2">
            <p className="text-sm">
              Arraste para mover e use os botões para ampliar.
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                className={controlClass}
                onClick={() => zoomIn()}
                type="button"
              >
                <ZoomIn aria-hidden="true" className="size-4" />
                Ampliar
              </button>
              <button
                className={controlClass}
                onClick={() => zoomOut()}
                type="button"
              >
                <ZoomOut aria-hidden="true" className="size-4" />
                Reduzir
              </button>
              <button
                className={controlClass}
                onClick={() => resetTransform()}
                type="button"
              >
                <RotateCcw aria-hidden="true" className="size-4" />
                Repor
              </button>
            </div>
          </div>
          <div className="overflow-hidden rounded-[1.5rem] bg-white">
            <TransformComponent
              contentClass="!w-full"
              wrapperClass="!w-full cursor-grab active:cursor-grabbing"
            >
              <Image
                alt="Organograma do Centro Social da Freguesia de Casal Comba"
                className="h-auto w-full"
                height={861}
                priority
                src="/images/organograma/organograma.svg"
                width={1590}
              />
            </TransformComponent>
          </div>
        </div>
      )}
    </TransformWrapper>
  )
}
