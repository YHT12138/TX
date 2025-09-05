
export class FishingUtils {
    // size 百分之1厘米
    public static getSizeDesc(size: number) {
        let num = size / 100;
        if (num >= 10000) {
            return i18n("评分") + `${(num / 10000).toFixed(1)}` + i18n("万");
        } else {
            return i18n("评分") + `${num.toFixed(1)}`
        }
    }
}