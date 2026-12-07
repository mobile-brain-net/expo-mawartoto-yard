import { Canvas, Circle, Path, Skia } from '@shopify/react-native-skia';
import { useMemo } from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';

import { yardColors } from '../theme/yardColors';

const BED_HEIGHT = 380;

type BuiltPath = ReturnType<ReturnType<typeof Skia.PathBuilder.Make>['build']>;

type StemArt = {
  key: string;
  stem: BuiltPath;
  leafLeft: BuiltPath;
  leafRight: BuiltPath;
  bloom: BuiltPath;
  heartX: number;
  heartY: number;
  heartR: number;
};

function yardPath(draw: (builder: ReturnType<typeof Skia.PathBuilder.Make>) => void): BuiltPath {
  const builder = Skia.PathBuilder.Make();
  draw(builder);
  return builder.build();
}

function letterPath(x: number, y: number, width: number, height: number): BuiltPath {
  const sx = (unit: number) => x + (unit / 100) * width;
  const sy = (unit: number) => y + (unit / 100) * height;
  return yardPath((builder) => {
    builder.moveTo(sx(8), sy(100));
    builder.lineTo(sx(8), sy(6));
    builder.lineTo(sx(30), sy(6));
    builder.lineTo(sx(50), sy(52));
    builder.lineTo(sx(70), sy(6));
    builder.lineTo(sx(92), sy(6));
    builder.lineTo(sx(92), sy(100));
    builder.lineTo(sx(72), sy(100));
    builder.lineTo(sx(72), sy(44));
    builder.lineTo(sx(54), sy(84));
    builder.lineTo(sx(46), sy(84));
    builder.lineTo(sx(28), sy(44));
    builder.lineTo(sx(28), sy(100));
    builder.close();
  });
}

function soilPath(width: number, height: number): BuiltPath {
  const crest = height * 0.78;
  return yardPath((builder) => {
    builder.moveTo(0, height);
    builder.lineTo(0, crest + 18);
    builder.quadTo(width * 0.5, crest - 34, width, crest + 12);
    builder.lineTo(width, height);
    builder.close();
  });
}

function stemPath(x: number, soilY: number, topY: number, lean: number): BuiltPath {
  const rise = soilY - topY;
  return yardPath((builder) => {
    builder.moveTo(x, soilY);
    builder.cubicTo(x + lean, soilY - rise * 0.45, x - lean * 0.4, topY + rise * 0.28, x + lean * 0.2, topY);
  });
}

function leafPath(x: number, y: number, direction: number): BuiltPath {
  return yardPath((builder) => {
    builder.moveTo(x, y);
    builder.quadTo(x + 18 * direction, y - 18, x + 32 * direction, y - 1);
    builder.quadTo(x + 14 * direction, y + 12, x, y);
    builder.close();
  });
}

function bloomPath(cx: number, cy: number, radius: number): BuiltPath {
  return yardPath((builder) => {
    for (let petal = 0; petal < 5; petal += 1) {
      const angle = -Math.PI / 2 + (petal / 5) * Math.PI * 2;
      const tipX = cx + Math.cos(angle) * radius;
      const tipY = cy + Math.sin(angle) * radius * 0.82;
      const left = angle - 0.75;
      const right = angle + 0.75;
      builder.moveTo(cx, cy);
      builder.cubicTo(
        cx + Math.cos(left) * radius * 0.9,
        cy + Math.sin(left) * radius * 0.9,
        tipX,
        tipY - radius * 0.15,
        tipX,
        tipY,
      );
      builder.cubicTo(
        tipX,
        tipY + radius * 0.2,
        cx + Math.cos(right) * radius * 0.9,
        cy + Math.sin(right) * radius * 0.9,
        cx,
        cy,
      );
      builder.close();
    }
  });
}

function buildBed(width: number, height: number, stems: number): { letter: BuiltPath; soil: BuiltPath; pictures: StemArt[] } {
  const soilY = height * 0.8;
  const pictures: StemArt[] = [];
  const count = Math.max(0, stems);

  for (let index = 0; index < count; index += 1) {
    const across = count === 1 ? 0.5 : index / (count - 1);
    const x = width * 0.12 + width * 0.76 * across;
    const lean = index % 2 === 0 ? 16 : -14;
    const reach = height * (0.26 + (index % 4) * 0.04);
    const topY = soilY - reach;
    const radius = count > 8 ? 12 : 16;
    const heartX = x + lean * 0.2;
    pictures.push({
      key: `stem-${index}-${count}`,
      stem: stemPath(x, soilY + 8, topY, lean),
      leafLeft: leafPath(x + lean * 0.15, topY + reach * 0.42, -1),
      leafRight: leafPath(x + lean * 0.1, topY + reach * 0.62, 1),
      bloom: bloomPath(heartX, topY, radius),
      heartX,
      heartY: topY,
      heartR: radius * 0.24,
    });
  }

  return {
    letter: letterPath(width * 0.12, height * 0.03, width * 0.76, height * 0.6),
    soil: soilPath(width, height),
    pictures,
  };
}

export function RoseBed({ stems }: { stems: number }) {
  const { width: windowWidth } = useWindowDimensions();
  const width = Math.max(windowWidth, 1);
  const bed = useMemo(() => buildBed(width, BED_HEIGHT, stems), [width, stems]);

  return (
    <Canvas style={[styles.canvas, { width }]}>
      <Path path={bed.letter} color={yardColors.letter} style="fill" />
      <Path path={bed.soil} color={yardColors.leaf} style="fill" />
      {bed.pictures.map((picture) => (
        <Path
          key={`${picture.key}-stem`}
          path={picture.stem}
          color={yardColors.leafDeep}
          style="stroke"
          strokeWidth={5}
          strokeCap="round"
        />
      ))}
      {bed.pictures.map((picture) => (
        <Path key={`${picture.key}-left`} path={picture.leafLeft} color={yardColors.leaf} style="fill" />
      ))}
      {bed.pictures.map((picture) => (
        <Path key={`${picture.key}-right`} path={picture.leafRight} color={yardColors.leafDeep} style="fill" />
      ))}
      {bed.pictures.map((picture) => (
        <Path key={`${picture.key}-bloom`} path={picture.bloom} color={yardColors.rose} style="fill" />
      ))}
      {bed.pictures.map((picture) => (
        <Circle
          key={`${picture.key}-heart`}
          cx={picture.heartX}
          cy={picture.heartY}
          r={picture.heartR}
          color={yardColors.roseDeep}
        />
      ))}
    </Canvas>
  );
}

const styles = StyleSheet.create({
  canvas: {
    height: BED_HEIGHT,
  },
});
