export class MathUtil {
    private static _ANGLE2RADIAN = Math.PI / 180;
    private static _RADIAN2ANGLE = 1 / MathUtil._ANGLE2RADIAN;

    public static angle2radian(val: number): number {
        return MathUtil._ANGLE2RADIAN * val;
    }

    public static radian2angle(val: number): number {
        return MathUtil._RADIAN2ANGLE * val;
    }

    public static clamp(val: number, min: number, max: number): number {
        return Math.min(max, Math.max(min, val));
    }

    public static shuffle<T>(arr: Array<T>) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
    }

    public static checkNumberNumBit(num: number, n: number): boolean {
        return (num & 1 << n) > 0
    }

}