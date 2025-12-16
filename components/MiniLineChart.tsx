import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { COLORS } from '../constants/colors';

interface MiniLineChartProps {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  showGradient?: boolean;
}

export default function MiniLineChart({
  data,
  width = 300,
  height = 100,
  color = COLORS.primaryOrange,
  showGradient = true,
}: MiniLineChartProps) {
  if (!data || data.length < 2) {
    return null;
  }

  // Sample data to reduce number of bars (take every nth point)
  const maxBars = 50;
  const step = Math.max(1, Math.floor(data.length / maxBars));
  const sampledData = data.filter((_, index) => index % step === 0);

  // Calculate min and max for scaling
  const minValue = Math.min(...sampledData);
  const maxValue = Math.max(...sampledData);
  const valueRange = maxValue - minValue || 1;

  // Determine if trend is up or down
  const isUpTrend = data[data.length - 1] >= data[0];
  const trendColor = isUpTrend ? '#27AE60' : '#E74C3C';

  const barWidth = (width - 20) / sampledData.length;
  const chartHeight = height - 20;

  return (
    <View style={[styles.container, { width, height }]}>
      {/* Background gradient effect */}
      <View style={[styles.gradientBg, { backgroundColor: `${trendColor}08` }]} />
      
      {/* Chart bars */}
      <View style={styles.chartArea}>
        {sampledData.map((value, index) => {
          const normalizedHeight = ((value - minValue) / valueRange) * chartHeight;
          const barHeight = Math.max(2, normalizedHeight);
          const opacity = 0.3 + (index / sampledData.length) * 0.7;
          const isLast = index === sampledData.length - 1;

          return (
            <View
              key={index}
              style={[
                styles.barContainer,
                { width: barWidth, height: chartHeight },
              ]}
            >
              {/* Bar fill from bottom */}
              <View
                style={[
                  styles.bar,
                  {
                    height: barHeight,
                    backgroundColor: trendColor,
                    opacity: showGradient ? opacity : 0.8,
                  },
                ]}
              />
              {/* Highlight for last bar */}
              {isLast && (
                <View
                  style={[
                    styles.lastBarIndicator,
                    {
                      bottom: barHeight - 4,
                      backgroundColor: trendColor,
                    },
                  ]}
                />
              )}
            </View>
          );
        })}
      </View>

      {/* Trend line overlay */}
      <View style={styles.trendLineContainer}>
        {sampledData.map((value, index) => {
          if (index === 0) return null;
          const prevValue = sampledData[index - 1];
          const prevHeight = ((prevValue - minValue) / valueRange) * chartHeight;
          const currentHeight = ((value - minValue) / valueRange) * chartHeight;
          
          const x1 = (index - 1) * barWidth + barWidth / 2 + 10;
          const x2 = index * barWidth + barWidth / 2 + 10;
          const y1 = chartHeight - prevHeight + 10;
          const y2 = chartHeight - currentHeight + 10;
          
          // Calculate line angle and length
          const length = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
          const angle = Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI);
          
          return (
            <View
              key={`line-${index}`}
              style={[
                styles.lineSegment,
                {
                  width: length,
                  left: x1,
                  top: y1,
                  backgroundColor: trendColor,
                  transform: [{ rotate: `${angle}deg` }],
                  opacity: 0.6 + (index / sampledData.length) * 0.4,
                },
              ]}
            />
          );
        })}
      </View>

      {/* Current price dot */}
      <View
        style={[
          styles.currentDot,
          {
            backgroundColor: trendColor,
            bottom: ((sampledData[sampledData.length - 1] - minValue) / valueRange) * chartHeight + 6,
            right: 6,
          },
        ]}
      />
      <View
        style={[
          styles.currentDotGlow,
          {
            backgroundColor: trendColor,
            bottom: ((sampledData[sampledData.length - 1] - minValue) / valueRange) * chartHeight + 2,
            right: 2,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    overflow: 'hidden',
    borderRadius: 8,
  },
  gradientBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 8,
  },
  chartArea: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  barContainer: {
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  bar: {
    width: '60%',
    borderRadius: 2,
    minHeight: 2,
  },
  lastBarIndicator: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  trendLineContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  lineSegment: {
    position: 'absolute',
    height: 2,
    borderRadius: 1,
    transformOrigin: 'left center',
  },
  currentDot: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    zIndex: 10,
  },
  currentDotGlow: {
    position: 'absolute',
    width: 16,
    height: 16,
    borderRadius: 8,
    opacity: 0.3,
    zIndex: 9,
  },
});
