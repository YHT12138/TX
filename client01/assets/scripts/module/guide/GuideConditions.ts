/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2020-04-20 11:46:19
 * @LastEditors: Jopix
 * @LastEditTime: 2021-08-31 17:00:22
 */

import { HeroLO } from "../../config/HeroLO";
import { UIMgr } from "../../core/manager/UIMgr";
import { ExpressionParser } from "../../extension/basecore/ExpressionParser";
import { View } from "../../extension/view/compoment/View";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { BagView } from "../bag/BagView";
import { ChampionModule } from "../champion/ChampionModule";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { GashaponModule } from "../gasha/GashaponModule";
import { HeroModule } from "../hero/HeroModule";
import { StoryModule } from "../story/StoryModule";
import { TaskModule } from "../task/TaskModule";
import { GuideModule } from "./GuideModule";
import { HeroUtils } from "../hero/utils/HeroUtils";
import { GuideTouchAreaCircle, GuideTouchAreaRect } from "./GuideTouchArea";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { AgentMgr } from "../../core/agent/AgentMgr";
import { StoryMgr } from "../story/StoryMgr";
import { BattleMgr } from "../battle/BattleMgr";
import { HangUpModule } from "../hangup/HangUpModule";
import { SummonerUtils } from "../summoner/utils/SummonerUtils";
import { SummonerModule } from "../summoner/SummonerModule";
import { CrystalTowerLO } from "../../config/CrystalTowerLO";
import { CrystalTowerMainView } from "../crystal_tower/CrystalTowerMainView";
import { HangUpView } from "../hangup/HangUpView";
import { BTN_ID } from "../main/MainBtnConfig";
import { HeroMainView } from "../hero/HeroMainView";
import { HangupTorchView } from "../hangup/HangupTorchView";
import { BagModule } from "../bag/BagModule";

/* 玩家等级 */
const getPlayerLevel = function(args: any[]):any{
    if (SummonerModule.Ins.info != null) {
        return SummonerModule.Ins.info.level; 
    }
    return 0;
}

/* 挂机关卡数 */
const getHangupPass = function(args: any[]):any{
    if (HangUpModule.Ins.challengeInfo != null) {
        return HangUpModule.Ins.challengeInfo.sectionId;
    }
    return 0;
}

/* 挂机波数 */
const getHangupRound = function(args: any[]):any{
    if (HangUpModule.Ins.challengeInfo != null) {
        return HangUpModule.Ins.challengeInfo.round; 
    }
    return 0;
}

/* 挂机模块是否通过指定关卡 */
const isHangupPass = function(args: any[]):any{
    // if (HangUpModule.Ins.challengeInfo != null && args != null && args.length == 2) {
    if (HangUpModule.Ins.challengeInfo != null && args != null &&  args.length > 0) {
        let section = Number.parseInt(args[0]);
        let round = 0;
        if (args.length > 1) {
            round = Number.parseInt(args[1]);
        } else {
            //没有配置指定波数，要求为当前关卡全通
            section++;
        }

        if (HangUpModule.Ins.challengeInfo.sectionId > section) {
            //已通关
            return true;
        } else {
            if (HangUpModule.Ins.challengeInfo.sectionId == section) {
                //检查波数
                return HangUpModule.Ins.challengeInfo.round > round;
            } else {
                return false;
            }
        }
    }

    return false;
}

/* 主角能升级 */
const isCanPlayerLevelUp = function(args: any[]):any{
    if (SummonerUtils.isUpSectionLevel()){
        return false;
    }

    let summonerInfo = SummonerModule.Ins.info;
    let section = summonerInfo?.sectionLevel ?? 0;
    let level = summonerInfo?.level ?? 0;
    let secMaxLevel = SummonerUtils.getSectionMaxLevel(section);
    let trueMaxLevel = SummonerUtils.getTrueMaxLevel(secMaxLevel).maxLevel;
    if (level >= trueMaxLevel) {
        return false;
    }

    let costInfo = SummonerUtils.getCanUpLevelAndCostInfo(level, trueMaxLevel);
    return EntityDataLoader.Ins.checkEnough(costInfo.cost, false);
}

/* 主角能升级 */
const getHeroLevelBtn = function(args: any[]):any{
    if (args == null || args.length <= 0)
    return null;

    let view = UIMgr.Ins.getView(HeroMainView) as HeroMainView;
    if (view == null) {
        return null;
    }
    let code = Number.parseInt(args[0]);
    let item = view.getHeroLevelBtn(code);
    if (item == null) {
        return null;
    }
    return item;
}

/* 挂机模块空闲中（没有点击） */
const isHangupIdle = function(args: any[]):any{
    return HangUpModule.Ins.isClickTimeout();
}

/* 获取魂火界面指定魂火的按钮 */
const getCrystaViewItemNodeByIndex = function(args: any[]):any {
    if (args == null || args.length <= 0)
        return null;

    let view = UIMgr.Ins.getView(CrystalTowerMainView) as CrystalTowerMainView;
    if (view == null) {
        return null;
    }

    let index = Number.parseInt(args[0]);
    let item = view.getItemByCfgCode(index);
    if (item == null) {
        return null;
    }
    return item;
}

/* 是否正在播放开魂火动画 */ 
const isPlayingOpenCrystalAnimation = function(args: any[]):boolean {
    let view = UIMgr.Ins.getView(CrystalTowerMainView) as CrystalTowerMainView;
    if (view == null) {
        return false;
    }

    return view.isPlayingAnimation();
}

/* 是否有指定魂火 */
const hasCrystalByIndex = function(args: any[]):any {
    if (args == null || args.length <= 0)
        return false;

    let code = Number.parseInt(args[0]);
    let lo = CrystalTowerLO.get(code);
    return lo.costs.checkEnough();
}

/* 获取道具数量 */
const getItemAmount = function(args: any[]):number {
    if (args == null || args.length <= 0)
        return 0;

    let code = Number.parseInt(args[0]);
    return BagModule.Ins.getItemNumByID(code);
}


/* 获取挂机按钮的功能入口 */
const getHangupViewEntryBtn = function(args: any[]):any {
    let view = UIMgr.Ins.getView(HangUpView) as HangUpView;
    if (view == null) {
        return null;
    }
    return view.getEntryIcon(BTN_ID[args[0]]);
}

/* 战斗主角位置 */
const getBattleRolePos = function(args: any[]):any {
    let view = UIMgr.Ins.getView(HangUpView) as HangUpView;
    if (view == null) {
        return null;
    }
    return view.getBattleRoleWorldPos()
}

/* 火炬是否实用 */ 
const isTorchUsed = function(args: any[]):any {
    return HangUpModule.Ins.torochEnableCode > 0
}


/*getItemInHangupTorchView*/
const getItemInHangupTorchView = function(args: any[]):any {
    let view = UIMgr.Ins.getView(HangupTorchView) as HangupTorchView;
    if (view == null) {
        return null;
    }
    let code = Number.parseInt(args[0]);
    return view.getItem(code);
}

const getSelectItemCodeInHangupTorchView = function(args: any[]):any {
    let view = UIMgr.Ins.getView(HangupTorchView) as HangupTorchView;
    if (view == null) {
        return null;
    }
    return view.getSelectItemCode()
}

/* 获取英雄数量 */
const getHeroAmount = function(args: any[]):any {
    if (HeroModule.Ins.heroList != null) {
        return HeroModule.Ins.heroList.length;
    }
    
    return 0;
}

/* 是否存在指定的英雄 */
const hasHeroBySubType = function(args: any[]):any {
    let code = args[0];
    if (code != null) {
        return HeroModule.Ins.hasHeroBySubType(code);
    }

    return false;
}



const getUiElm = function (args: any[]) {
    let viewName = args[0];

    if(typeof viewName == "string"){
        let view = UIMgr.Ins.getView(viewName);
        if(view && view){
            let uiName = args[1];
            return (view as View).getElm(uiName);
        }
    }else{
        let node = viewName as cc.Node;
        return node.getChildByName(args[1]);
    }
}



const getRectByLine = function (args: any[]) {
    let p1: cc.Vec2 = args[0]
    let p2: cc.Vec2 = args[1]
    let offsetX = Number(args[2] || "0");
    let offsetY = Number(args[3] || "0");
    let inner = Number(args[4] || "0")
    let w = Math.abs(p1.x - p2.x) + inner * 2;
    let h = Math.abs(p1.y - p2.y) + inner * 2;
    let p = cc.v2((p1.x+p2.x)*0.5 + offsetX, (p1.y+p2.y)*0.5 + offsetY);
    return new GuideTouchAreaRect(p, w, h, inner);
}

const getUiElmPos = function (args: any[]) {
    let viewName = args[0];
    let uiElm = undefined;
    if(typeof viewName == "string"){
        let view = UIMgr.Ins.getView(viewName);
        if(view && view){
            let uiName = args[1];
            uiElm = (view as View).getElm(uiName);
        }
    }else{
        let node = viewName as cc.Node;
        uiElm = node.getChildByName(args[1])
    }
    if(uiElm != null && uiElm.parent != null){
        let p = uiElm.parent.convertToWorldSpaceAR(cc.v2(uiElm.position))
        let size = cc.view.getVisibleSize();
        p.x = -size.width + p.x;
        p.y = -size.height + p.y;
        return p;
    }
    return cc.v2(0,0);
}

const getUiElmRect = function (args: any[]) {
    let viewName = args[0];
    let uiElm : cc.Node = undefined;
    if(typeof viewName == "string"){
        let view = UIMgr.Ins.getView(viewName);
        if(view && !view.isPlayAnimation){
            let uiName = args[1];
            uiElm = (view as View).getElm(uiName);
        }
    }else{
        let node = viewName as cc.Node;
        uiElm = node.getChildByName(args[1])
    }
    if(uiElm != null && uiElm.parent != null){
        let p = uiElm.parent.convertToWorldSpaceAR(cc.v2(uiElm.position))
        let size = cc.view.getVisibleSize();
        p.x = -size.width + p.x;
        p.y = -size.height + p.y;
        return new GuideTouchAreaRect(p, uiElm.getContentSize().width * uiElm.scaleX, uiElm.getContentSize().height * uiElm.scaleY);
    }
    return new GuideTouchAreaRect(cc.v2(0,0), 0,0);
}

const getUiElmInChirlren = function (args: any[]) {
    let uiElm = args[0] as cc.Node;
    let index = Number(args[1]);
    if(uiElm && uiElm.childrenCount > index){

        let cmp = uiElm.getComponent(ScrollerListComponent);
        if(cmp){
            return cmp.getItemByIndex(index);
        }else{
            return uiElm.children[index]
        }
    }
}

const getUiElmPosInChirlren = function (args: any[]) {
    let uiElm = args[0] as cc.Node;
    let index = Number(args[1]);
    if(uiElm != null && uiElm.childrenCount > index){
        let obj = uiElm.children[index];
        if(obj.parent != null){
            let p = obj.parent.convertToWorldSpaceAR(cc.v2(obj.position))
            let size = cc.view.getVisibleSize();
            p.x = -size.width + p.x;
            p.y = -size.height + p.y;
            return p;
        }
    }
    return cc.v2(0,0)
}

const getUiElmRectInChirlren = function (args: any[]):GuideTouchAreaRect {
    let uiElm = args[0] as cc.Node;
    let index = Number(args[1]);
    if(uiElm != null && uiElm.childrenCount > index){
        let obj = uiElm.children[index];
        if(obj.parent != null){
            let p = obj.parent.convertToWorldSpaceAR(cc.v2(obj.position))
            let size = cc.view.getVisibleSize();
            p.x = -size.width + p.x;
            p.y = -size.height + p.y;
            return new GuideTouchAreaRect(p, obj.getContentSize().width * obj.scaleX, obj.getContentSize().height * obj.scaleY);
        }
    }
    return null;
}


const getRectByNode = function (args: any[]):GuideTouchAreaRect {
    let uiElm : cc.Node = args[0];
    if(uiElm != null && uiElm.parent != null){
        let p = uiElm.parent.convertToWorldSpaceAR(cc.v2(uiElm.position))
        let size = cc.view.getVisibleSize();
        p.x = -size.width + p.x;
        p.y = -size.height + p.y;
        return new GuideTouchAreaRect(p, uiElm.getContentSize().width * uiElm.scaleX, uiElm.getContentSize().height * uiElm.scaleY);
    }
    return null;
}

const getRect = function (args: any[]) {
    let pos = args[0];
    let size = cc.view.getVisibleSize();
    pos.x = -size.width + pos.x;
    pos.y = -size.height + pos.y;

    let width = Number(args[1] || "0");
    let height = Number(args[2] || "0");
    let offsetX = Number(args[3] || "0");
    let offsetY = Number(args[4] || "0");
    return new GuideTouchAreaRect(cc.v2(pos.x + offsetX, pos.y + offsetY), width, height);
}


const getScreen = function (args: any[]) {
    let show = 0;
    if(args){
        show = Number(args[0] || "0");
    }
    let size = cc.view.getVisibleSize();
    let ret = new GuideTouchAreaRect(cc.v2(-size.width*0.5,-size.height*0.5), size.width, size.height);
    ret.valid = (show == 1);
    return ret
}

const getCircle= function (args: any[]) {
    let pos = args[0];
    let radius = Number(args[1] || "0");
    let offsetX = Number(args[2] || "0");
    let offsetY = Number(args[3] || "0");
    return new GuideTouchAreaCircle(cc.v2(pos.x + offsetX, pos.y + offsetY), radius);
}

const hasPopView = function(args: any[]):any{
    return UIMgr.Ins.getLayer(UILayerType.View).childrenCount>0;
}

const getRiskType = function(args: any[]):any{
    return this.guajiProxy.curLayerInfo.position.type
}

const isGuideRecorded = function(args: any[]):any{
    let ret = GuideModule.Ins.serverGuideInfo[ Number(args[0])];
    // console.log("查看", Number(args[0]),ret, GuideModule.Ins.serverGuideInfo)
    return ret != undefined && ret == 1;
}

const setGuideRecorded = function(args: any[]):any{
    GuideModule.Ins.setGuideInfo(Number(args[0]))
}

const getGashaponNum = function(args: any[]):any{
    let info = GashaponModule.Ins.getInfoByType(args[0]);
    return info ? info.hTimes: 0;
}

const hasTaskToGet = function (args: any[]):any{
    let taskType = Number(args[0]);
    let taskInfo = TaskModule.Ins.taskAllInfo.getValue(taskType);
    if (!taskInfo) {
        return false;
    }

    for (let i = 0, len = taskInfo.length; i < len; i++) {
        let info = taskInfo.getValueByIndex(i);
        if (info && !info.isTarget && info.isDone) {
            return true;
        }
    }

    return false;
}

const getMaxHeroSection = function (args: any[]):any{
    let allHeros =  HeroModule.Ins.heroList;
    let maxSection = 0;
    for (let i = 0; i < allHeros.length; i++) {
        let heroData = allHeros.get(i);
        if(heroData && heroData.code){
            let heroConfig = HeroLO.get(heroData.code);
            if(!args[0] || heroConfig.subType == Number(args[0])){
                if(heroData.pos != undefined && heroData.level > maxSection){
                    maxSection = heroData.sectionLevel
                }
            }
        }
    }
    return maxSection;
}

const getFreeHeroNum = function(args: any[]):any{
    let num = 0
    let allHeroes = HeroModule.Ins.heroList
    for (let i = 0; i < allHeroes.length; i++) {
        let hero = allHeroes.get(i);
        if (!hero.pos) {
            ++num
        }
    }
    return num;
}


const getHeroNumOnBag = function(args: any[]):any{
    let num = 0
    let subType = Number(args[0]);
    let allHeroes = HeroModule.Ins.heroList
    for (let i = 0; i < allHeroes.length; i++) {
        let hero = allHeroes.get(i);
        let heroConfig = HeroLO.get(hero.code);
        if(heroConfig.subType == subType && hero.pos != undefined){
            ++num
        }
    }
    return num;
}


const isCheckItems = function(args: any[]){

    let costs = []
    for(let i = 0; i < args.length; i=i+3){
        costs.push([Number(args[i+0]), Number(args[i+1]), Number(args[i+2]) ])
    }

    if(EntityDataLoader.Ins.checkEnough(costs, false)){
        return true;
    }else{
        return false;
    }
}


const isUIOpen = function(args: any[]):any{
    // console.log("界面", args[0], UIMgr.Ins.isOpen(args[0]))
    return UIMgr.Ins.isOpenAndShowed(args[0]);
}

const isWithoutPopUi = function (args: any[]) {
    let view = UIMgr.Ins.getTopView(UILayerType.View);
    if(!view || view.name == args[0]){
        return true;
    }else{
        return false;
    }
}

const getCurChampionID = function(args: any[]){
    return ChampionModule.Ins.championInfo.id;
}


const hasFreeGashapon = function (args: any[]) {
    let info = GashaponModule.Ins.getInfoByType(Number(args[0]))
    if (info && info.freeTimes > 0) {
        return true;
    }else{
        return false;
    }
}


const isStoryPlayed = function(args: any[]){
    let id = Number(args[0]);
    if(StoryModule.Ins.isRecord(id)){
        return true;
    }else{
        return false;
    }
}

const getBagViewTapIndex = function(args: any[]){
    let topView = UIMgr.Ins.getView(BagView) as BagView;
    if (topView) {
        return topView.getCurTagIndex();
    }
    return -1;
}

const getBagViewItemIndex = function(args: any[]){
    let topView = UIMgr.Ins.getView(BagView) as BagView;
    if (topView) {
        let code = Number(args[0])
        return topView.getItemIndex(code);
    }
    return -1;
}

const isAdventureEventTiggered = function(args: any[]){
    return GuideModule.Ins.isAdventureEventTiggered(Number(args[0]))
}

const checkCostForHeroLevelUp = function(args: any[]){
    let levelFrom = Number(args[0])
    let levelTo = Number(args[1])
    let maxLevel = Number(args[2])
    
    let level = Math.min(levelTo, maxLevel);
    let costs = HeroUtils.getUpLevelCosts(levelFrom, level - levelFrom);
    if(EntityDataLoader.Ins.checkEnough(costs, false)){
        return true;
    }else{
        return false;
    }
}

const isHeroShowInUpSectionView = function( args: any[]){
    let heroSubType = Number(args[0]);
    return HeroModule.Ins.isHeroShowInUpSectionView(heroSubType)
}

const isHeroShowInGetHeroView = function( args: any[]){
    let heroSubType = Number(args[0]);
    return HeroModule.Ins.isHeroShowInGetHeroView(heroSubType)
}

const isPlayerNameChanged = function( args: any[]){
    return !!AgentMgr.Ins.loginGameR?.isCreated;
}

const openView = function( args: any[]){
    let viewName = args[0] || "";
    if (viewName == "") {
        console.log("openView找不到界面-->",viewName)
        return;
    }
    let params = args[1];
    UIMgr.Ins.open(viewName, UILayerType.View, params);
}

const playStory = function( args: any[]){
    let storyID = Number(args[0]);
    StoryMgr.Ins.playStory(storyID);
}

const isBattle = function( args: any[]){
    let battleType = undefined;
    if(args != null && args.length > 0){
        battleType = Number(args[0]);
    }
    return BattleMgr.Ins.isInBattle(battleType);
}

export const guideConditionsRegiste = function(express: ExpressionParser):any{
    
    express.addFunction("getUiElm", getUiElm);
    express.addFunction("getUiElmPos", getUiElmPos);
    express.addFunction("getUiElmRect", getUiElmRect);
    express.addFunction("getRect", getRect);
    express.addFunction("getRectByNode", getRectByNode);
    express.addFunction("getScreen", getScreen);
    express.addFunction("getCircle", getCircle);
    express.addFunction("getPlayerLevel", getPlayerLevel);
    express.addFunction("isCanPlayerLevelUp", isCanPlayerLevelUp);
    express.addFunction("isHangupIdle", isHangupIdle);
    express.addFunction("getHangupPass", getHangupPass);
    express.addFunction("getHangupRound", getHangupRound);
    express.addFunction("isHangupPass", isHangupPass);
    express.addFunction("getHeroAmount", getHeroAmount);
    express.addFunction("hasHeroBySubType", hasHeroBySubType);
    express.addFunction("hasCrystalByIndex", hasCrystalByIndex);
    express.addFunction("getHangupViewEntryBtn", getHangupViewEntryBtn);
    express.addFunction("getCrystaViewItemNodeByIndex", getCrystaViewItemNodeByIndex);
    express.addFunction("getItemAmount", getItemAmount);
    express.addFunction("isPlayingOpenCrystalAnimation", isPlayingOpenCrystalAnimation);
    
    
    express.addFunction("isUIOpen", isUIOpen);
    express.addFunction("isWithoutPopUi", isWithoutPopUi);
    express.addFunction("isGuideRecorded", isGuideRecorded);
    express.addFunction("hasFreeGashapon", hasFreeGashapon);
    express.addFunction("getGashaponNum", getGashaponNum);
    express.addFunction("getFreeHeroNum", getFreeHeroNum);
    express.addFunction("hasPopView", hasPopView);
    express.addFunction("getUiElmInChirlren", getUiElmInChirlren);
    express.addFunction("getUiElmPosInChirlren", getUiElmPosInChirlren);
    express.addFunction("getUiElmRectInChirlren", getUiElmRectInChirlren);
    express.addFunction("isStoryPlayed", isStoryPlayed);
    express.addFunction("hasTaskToGet", hasTaskToGet);
    express.addFunction("getMaxHeroSection", getMaxHeroSection);
    express.addFunction("getRectByLine", getRectByLine);
    express.addFunction("setGuideRecorded", setGuideRecorded);
    express.addFunction("getCurChampionID", getCurChampionID);
    express.addFunction("isCheckItems", isCheckItems);
    express.addFunction("getBagViewTapIndex", getBagViewTapIndex);
    express.addFunction("getBagViewItemIndex", getBagViewItemIndex);
    express.addFunction("isAdventureEventTiggered", isAdventureEventTiggered);
    express.addFunction("checkCostForHeroLevelUp", checkCostForHeroLevelUp);
    express.addFunction("isHeroShowInUpSectionView", isHeroShowInUpSectionView);
    express.addFunction("isHeroShowInGetHeroView", isHeroShowInGetHeroView);
    express.addFunction("isPlayerNameChanged", isPlayerNameChanged);
    express.addFunction("openView", openView);
    express.addFunction("playStory", playStory);
    express.addFunction("isBattle", isBattle);
    express.addFunction("getHeroNumOnBag", getHeroNumOnBag);
    express.addFunction("getHeroLevelBtn", getHeroLevelBtn);
    express.addFunction("getBattleRolePos", getBattleRolePos);
    express.addFunction("isTorchUsed", isTorchUsed);
    express.addFunction("getItemInHangupTorchView", getItemInHangupTorchView);
    express.addFunction("getSelectItemCodeInHangupTorchView", getSelectItemCodeInHangupTorchView);
    

}
