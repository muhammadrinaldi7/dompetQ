import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Circle, G } from 'react-native-svg';

interface DonutSegment {
  value: number;
  color: string;
  label: string;
}

interface DonutChartProps {
  data: DonutSegment[];
  radius?: number;
  strokeWidth?: number;
  centerLabel?: string;
  centerValue?: string;
}

export default function DonutChart({ 
  data, 
  radius = 55, 
  strokeWidth = 20,
  centerLabel,
  centerValue 
}: DonutChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  if (total === 0) return null;

  const innerRadius = radius - strokeWidth / 2;
  const circumference = 2 * Math.PI * innerRadius;
  const size = radius * 2 + strokeWidth;

  let cumulativePercentage = 0;

  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <G rotation="-90" origin={`${size / 2}, ${size / 2}`}>
          {data.map((segment, index) => {
            const percentage = segment.value / total;
            const strokeDasharray = `${circumference * percentage} ${circumference * (1 - percentage)}`;
            const strokeDashoffset = -circumference * cumulativePercentage;
            cumulativePercentage += percentage;

            return (
              <Circle
                key={index}
                cx={size / 2}
                cy={size / 2}
                r={innerRadius}
                fill="none"
                stroke={segment.color}
                strokeWidth={strokeWidth}
                strokeDasharray={strokeDasharray}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="butt"
              />
            );
          })}
        </G>
      </Svg>
      {/* Center Label */}
      {(centerLabel || centerValue) && (
        <View style={{ 
          position: 'absolute', 
          alignItems: 'center', 
          justifyContent: 'center' 
        }}>
          {centerLabel && (
            <Text style={{ color: '#9CA3AF', fontSize: 9 }}>{centerLabel}</Text>
          )}
          {centerValue && (
            <Text style={{ color: '#1F2937', fontSize: 11, fontWeight: '700' }}>{centerValue}</Text>
          )}
        </View>
      )}
    </View>
  );
}
