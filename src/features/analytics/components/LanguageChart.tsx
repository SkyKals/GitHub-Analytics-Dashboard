import Card from '../../../components/molecules/Card/Card'
import type { ReactElement } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { LanguageDatum } from '../model/groupRepositoriesByLanguage'

type ChartType = 'bar' | 'pie'

type LanguageChartProps = {
  data: readonly LanguageDatum[]
  type: ChartType
}

const CHART_COLORS = Array.from({ length: 6 }, (_, index) => `var(--chart-${index + 1})`)

function ChartHint({ active, payload, label }: {
  active?: boolean
  label?: string
  payload?: { name?: string; value?: number }[]
}) {
  const item = payload?.[0]
  if (!active || !item) return null
  return <Card padding="sm">{label ?? item.name}: {item.value}</Card>
}

function LanguageValues({ data, type }: LanguageChartProps): ReactElement {
  return (
    <ul data-chart={type} className="ui-actions ui-description ui-legend" aria-label="Значення графіка мов">
      {data.map(({ language, count }) => <li key={language}>{language}: {count}</li>)}
    </ul>
  )
}

export default function LanguageChart({ data, type }: LanguageChartProps): ReactElement {
  if (!data.length) return <p className="ui-description">Немає даних для графіка.</p>

  return (
    <>
      <div className="ui-chart">
        <ResponsiveContainer width="100%" height="100%">
          {type === 'bar' ? (
            <BarChart data={data}>
              <CartesianGrid stroke="var(--border)" />
              <XAxis dataKey="language" tick={{ fill: 'var(--text-muted)' }} />
              <YAxis allowDecimals={false} domain={[0, 'dataMax']} tick={{ fill: 'var(--text-muted)' }} />
              <Tooltip content={<ChartHint />} />
              <Bar dataKey="count" name="Репозиторії" fill="var(--chart-1)" />
            </BarChart>
          ) : (
            <PieChart>
              <Tooltip content={<ChartHint />} />
              <Pie data={data} dataKey="count" nameKey="language">
                {data.map((datum, index) => <Cell key={datum.language} fill={CHART_COLORS[index % CHART_COLORS.length]} />)}
              </Pie>
            </PieChart>
          )}
        </ResponsiveContainer>
      </div>
      <LanguageValues data={data} type={type} />
    </>
  )
}
