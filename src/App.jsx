import { useState, useMemo } from 'react'

const PURPLE = { bg: '#EEEDFE', bar: '#534AB7', text: '#3C3489', light: '#AFA9EC' }
const TEAL = { bg: '#E1F5EE', bar: '#1D9E75', text: '#085041', light: '#5DCAA5' }

function roundTo(val, step) {
  return Math.round(val / step) * step
}

function NeighborRow({ value, raw, isMatch, color, maxVal }) {
  const pct = maxVal > 0 ? (value / maxVal) * 100 : 0
  const diff = value - raw
  const diffStr =
    Math.abs(diff) < 0.005
      ? 'exact'
      : diff > 0
        ? '+' + diff.toFixed(2)
        : diff.toFixed(2)

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '7px 10px',
        borderRadius: 8,
        background: isMatch ? color.bg : 'transparent',
        transition: 'background 0.2s',
      }}
    >
      <span
        style={{
          fontFamily: "'JetBrains Mono', 'SF Mono', Menlo, monospace",
          fontSize: 14,
          fontWeight: isMatch ? 600 : 400,
          minWidth: 38,
          textAlign: 'right',
          color: isMatch ? color.text : '#999',
        }}
      >
        {value}
      </span>
      <div
        style={{
          flex: 1,
          height: isMatch ? 10 : 5,
          borderRadius: 3,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: '#e5e5e5',
            borderRadius: 3,
            opacity: 0.5,
          }}
        />
        <div
          style={{
            height: '100%',
            width: `${pct}%`,
            borderRadius: 3,
            background: color.bar,
            opacity: isMatch ? 1 : 0.25,
            transition: 'width 0.3s ease, opacity 0.3s',
          }}
        />
      </div>
      <span
        style={{
          fontFamily: "'JetBrains Mono', 'SF Mono', Menlo, monospace",
          fontSize: 11,
          minWidth: 58,
          textAlign: 'right',
          color: isMatch ? color.bar : '#bbb',
          fontWeight: isMatch ? 600 : 400,
        }}
      >
        {diffStr}
      </span>
      <span style={{ fontSize: 11, color: '#ccc', minWidth: 16 }}>px</span>
    </div>
  )
}

function RoundColumn({ title, step, raw, color }) {
  const rounded = Math.max(step, roundTo(raw, step))

  const neighbors = useMemo(() => {
    const arr = []
    const lo = Math.max(step, rounded - step * 3)
    const hi = rounded + step * 3
    for (let v = lo; v <= hi; v += step) arr.push(v)
    if (!arr.includes(rounded)) {
      arr.push(rounded)
      arr.sort((a, b) => a - b)
    }
    return arr
  }, [rounded, step])

  const maxVal = Math.max(...neighbors)

  return (
    <div style={{ flex: 1, minWidth: 260 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          marginBottom: 12,
          paddingBottom: 10,
          borderBottom: `2px solid ${color.bar}`,
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: '50%',
            background: color.bar,
          }}
        />
        <span
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: color.text,
            letterSpacing: '0.03em',
            textTransform: 'uppercase',
          }}
        >
          {title}
        </span>
      </div>
      <div
        style={{
          background: 'white',
          borderRadius: 12,
          border: '1px solid #f0f0f0',
          padding: '6px 4px',
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
        }}
      >
        {neighbors.map((v) => (
          <NeighborRow
            key={v}
            value={v}
            raw={raw}
            isMatch={v === rounded}
            color={color}
            maxVal={maxVal}
          />
        ))}
      </div>
      <div style={{ textAlign: 'center', marginTop: 14 }}>
        <span
          style={{
            fontSize: 11,
            color: '#aaa',
            letterSpacing: '0.04em',
          }}
        >
          ROUNDED
        </span>
        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            fontFamily: "'JetBrains Mono', 'SF Mono', Menlo, monospace",
            color: color.bar,
            marginTop: 2,
          }}
        >
          {rounded}
          <span style={{ fontSize: 14, fontWeight: 400, color: '#bbb' }}>
            {' '}px
          </span>
        </div>
      </div>
    </div>
  )
}

function InputCard({ label, unit, value, onChange, step }) {
  return (
    <div
      style={{
        background: 'white',
        borderRadius: 14,
        border: '1px solid #e8e8e8',
        padding: '12px 18px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        minWidth: 110,
      }}
    >
      <span
        style={{
          fontSize: 11,
          color: '#aaa',
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
          marginBottom: 6,
        }}
      >
        {label}
      </span>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          step={step}
          min="0.01"
          style={{
            width: 64,
            fontSize: 22,
            fontWeight: 700,
            fontFamily: "'JetBrains Mono', 'SF Mono', Menlo, monospace",
            textAlign: 'center',
            border: 'none',
            outline: 'none',
            background: 'transparent',
            color: '#1a1a1a',
            padding: 0,
          }}
        />
        <span style={{ fontSize: 13, color: '#bbb' }}>{unit}</span>
      </div>
    </div>
  )
}

export default function App() {
  const [fontSize, setFontSize] = useState('16')
  const [multiplier, setMultiplier] = useState('1.5')

  const fs = Math.max(0.1, parseFloat(fontSize) || 16)
  const mult = parseFloat(multiplier) || 1
  const raw = fs * mult

  return (
    <div style={{ padding: '40px 24px', minHeight: '100vh' }}>
      <div style={{ maxWidth: 720, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: 36, textAlign: 'center' }}>
          <h1
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: '#1a1a1a',
              margin: 0,
              letterSpacing: '-0.02em',
            }}
          >
            Font line height calculator
          </h1>
          <p style={{ fontSize: 14, color: '#999', marginTop: 6 }}>
            Multiply your font size, snap to the nearest multiple of 4 or 8
          </p>
        </div>

        {/* Inputs */}
        <div
          style={{
            display: 'flex',
            gap: 16,
            justifyContent: 'center',
            alignItems: 'stretch',
            marginBottom: 28,
            flexWrap: 'wrap',
          }}
        >
          <InputCard
            label="Font size"
            unit="px"
            value={fontSize}
            onChange={setFontSize}
            step="1"
          />
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              color: '#ccc',
              fontSize: 22,
              fontWeight: 300,
            }}
          >
            ×
          </div>
          <InputCard
            label="Multiplier"
            unit="×"
            value={multiplier}
            onChange={setMultiplier}
            step="0.05"
          />
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              color: '#ccc',
              fontSize: 22,
              fontWeight: 300,
            }}
          >
            =
          </div>
          <div
            style={{
              background: 'white',
              borderRadius: 14,
              border: '1px solid #e8e8e8',
              padding: '12px 24px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minWidth: 120,
            }}
          >
            <span
              style={{
                fontSize: 11,
                color: '#aaa',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              Raw result
            </span>
            <span
              style={{
                fontSize: 24,
                fontWeight: 700,
                fontFamily: "'JetBrains Mono', 'SF Mono', Menlo, monospace",
                color: '#1a1a1a',
                marginTop: 2,
              }}
            >
              {raw % 1 === 0 ? raw : raw.toFixed(2)}
              <span style={{ fontSize: 13, fontWeight: 400, color: '#bbb' }}>
                {' '}px
              </span>
            </span>
          </div>
        </div>

        {/* Columns */}
        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
          <RoundColumn title="Snap to ×4" step={4} raw={raw} color={PURPLE} />
          <RoundColumn title="Snap to ×8" step={8} raw={raw} color={TEAL} />
        </div>

        {/* Footer */}
        <p
          style={{
            textAlign: 'center',
            fontSize: 12,
            color: '#ccc',
            marginTop: 32,
          }}
        >
          Highlighted row = nearest snap · Diff shows offset from raw value
        </p>
      </div>
    </div>
  )
}
