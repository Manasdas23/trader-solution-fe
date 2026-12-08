import { useEffect, useRef } from 'react'
import {
  AreaSeries, BarSeries, CandlestickSeries, ColorType, HistogramSeries, LineSeries,
  createChart, type ISeriesApi, type SeriesType,
} from 'lightweight-charts'
import type { Candle } from '@/data/demo'

export type ChartType = 'candles' | 'line' | 'area' | 'ohlc'

/**
 * Rendering is isolated in this component (the "chart-engine" seam).
 * Callers pass plain candle data and a chart type, never library objects,
 * so the renderer can be swapped without touching pages.
 */
export default function PriceChart({
  candles, type = 'candles', showVolume = true, height = 420,
}: { candles: Candle[]; type?: ChartType; showVolume?: boolean; height?: number }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const chart = createChart(ref.current, {
      height,
      layout: { background: { type: ColorType.Solid, color: '#171d25' }, textColor: '#8b95a5' },
      grid: { vertLines: { color: '#1d2530' }, horzLines: { color: '#1d2530' } },
      rightPriceScale: { borderColor: '#252d38' },
      timeScale: { borderColor: '#252d38' },
      autoSize: true,
    })

    let main: ISeriesApi<SeriesType>
    if (type === 'line') {
      main = chart.addSeries(LineSeries, { color: '#2962ff', lineWidth: 2 })
      main.setData(candles.map((c) => ({ time: c.time, value: c.close })))
    } else if (type === 'area') {
      main = chart.addSeries(AreaSeries, { lineColor: '#2962ff', topColor: 'rgba(41,98,255,.35)', bottomColor: 'rgba(41,98,255,0)' })
      main.setData(candles.map((c) => ({ time: c.time, value: c.close })))
    } else if (type === 'ohlc') {
      main = chart.addSeries(BarSeries, { upColor: '#16c784', downColor: '#ea3943' })
      main.setData(candles)
    } else {
      main = chart.addSeries(CandlestickSeries, {
        upColor: '#16c784', downColor: '#ea3943', borderVisible: false,
        wickUpColor: '#16c784', wickDownColor: '#ea3943',
      })
      main.setData(candles)
    }

    if (showVolume) {
      const vol = chart.addSeries(HistogramSeries, { priceFormat: { type: 'volume' }, priceScaleId: 'vol' })
      chart.priceScale('vol').applyOptions({ scaleMargins: { top: 0.8, bottom: 0 } })
      vol.setData(
        candles.map((c) => ({ time: c.time, value: c.volume, color: c.close >= c.open ? 'rgba(22,199,132,.4)' : 'rgba(234,57,67,.4)' })),
      )
    }
    chart.timeScale().fitContent()
    return () => chart.remove()
  }, [candles, type, showVolume, height])

  return <div ref={ref} style={{ height }} />
}
