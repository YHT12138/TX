export enum EndlessTowerEventType {

    //更新成就
    updateAchievement

}



export interface EndLessTowerItemConfig {
    bg: string,
    bgPosX: number,
    bgPosy: number,

    AperturePosX: number
    AperturePosY: number

    lbX: number
    lbY: number

    modelX: number
    modelY: number
    modelScaleX: number
    modelScaleY: number

    lineScaleX: number
    linePosX: number
    linePosY: number


}



//1朝右边，0左边
export const leftRightConfig: { [key: number]: EndLessTowerItemConfig } = {
    [1]: {
        bg: 'endlessTower/ui/dscj_img_ziyuan05',
        bgPosX: -22,
        bgPosy: 22,
        AperturePosX: 270,
        AperturePosY: 220,
        lbX: 120,
        lbY: 20,
        modelX: 145,
        modelY: 115,
        modelScaleX: -0.18,
        modelScaleY: 0.18,
        lineScaleX: 1,
        linePosX: 170,
        linePosY: 130,

    },
    [0]: {
        bg: 'endlessTower/ui/dscj_img_ziyuan02',
        bgPosX: -90,
        bgPosy: 0,
        AperturePosX: -280,
        AperturePosY: 180,
        lbX: -200,
        lbY: 50,
        modelX: -135,
        modelY: 90,
        modelScaleX: 0.18,
        modelScaleY: 0.18,
        lineScaleX: -1,
        linePosX: -175,
        linePosY: 120,


    },
    //起点，到第一关,右边
    [9999]: {
        bg: 'endlessTower/ui/dscj_img_ziyuan04',
        bgPosX: -22,
        bgPosy: -80,
        AperturePosX: 270,
        AperturePosY: 220,
        lbX: 120,
        lbY: 20,
        modelX: 145,
        modelY: 115,
        modelScaleX: -0.18,
        modelScaleY: 0.18,
        lineScaleX: 1,
        linePosX: 130,
        linePosY: 135,

    }
}
