using System;
using UnityEngine;
using UnityEditor;
using BT.Editor;

namespace BT
{
    [Action(4, "子弹/线性飞行子弹", "发射直线飞行子弹,打击所有目标", (int)EditorType.Skill)]
    [Serializable]
    public class BulletLinearDesigner : BaseActionNodeDesigner
    {
        public BulletLinearBtNodeVo NodeVo = new BulletLinearBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.Space(10);
            GUILayout.Label("绑定数据:", BehaviorTreeEditorStyles.preLabel);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("绑定效果:", GUILayout.Width(60));
            this.NodeVo.AffectId = EditorGUILayout.TextField("", this.NodeVo.AffectId);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("触发伤害:", GUILayout.Width(60));
            this.NodeVo.IsTriggerAffect = EditorGUILayout.Toggle(this.NodeVo.IsTriggerAffect);
            GUILayout.EndHorizontal();

            if (this.NodeVo.IsTriggerAffect)
            {
                GUILayout.BeginHorizontal();
                EditorGUILayout.LabelField("伤害百分比:", GUILayout.Width(70));
                int percent = Mathf.FloorToInt(this.NodeVo.AffectPercent * 100);
                percent = EditorGUILayout.IntSlider("", percent, 0, 100);
                this.NodeVo.AffectPercent = (float)percent / 100;
                GUILayout.EndHorizontal();

                GUILayout.BeginHorizontal();
                EditorGUILayout.LabelField("延迟触发:", GUILayout.Width(70));
                this.NodeVo.DelayTriggerTime = EditorGUILayout.FloatField("", this.NodeVo.DelayTriggerTime);
                GUILayout.EndHorizontal();
                GUILayout.BeginHorizontal();

                EditorGUILayout.LabelField("多段触发:", GUILayout.Width(70));
                this.NodeVo.IsTriggerMulti = EditorGUILayout.Toggle(this.NodeVo.IsTriggerMulti);
                GUILayout.EndHorizontal();

                if (this.NodeVo.IsTriggerMulti)
                {
                    GUILayout.BeginHorizontal();
                    EditorGUILayout.LabelField("分段次数:", GUILayout.Width(80));
                    this.NodeVo.TiggerTimes = EditorGUILayout.IntField("", this.NodeVo.TiggerTimes);
                    GUILayout.EndHorizontal();

                    GUILayout.BeginHorizontal();
                    EditorGUILayout.LabelField("触发间隔:", GUILayout.Width(80));
                    this.NodeVo.TriggerInterval = EditorGUILayout.FloatField("", this.NodeVo.TriggerInterval);
                    GUILayout.EndHorizontal();
                }
            }

            GUILayout.Space(10);
            GUILayout.Label("子弹特效:", BehaviorTreeEditorStyles.preLabel);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("特效资源:", GUILayout.Width(80));
            this.NodeVo.BulletEffectPath = EditorGUILayout.TextField("", this.NodeVo.BulletEffectPath);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("AOE效果:", GUILayout.Width(80));
            this.NodeVo.IsAoe = EditorGUILayout.Toggle(this.NodeVo.IsAoe);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("子弹层级:", GUILayout.Width(80));
            this.NodeVo.BulletEffectLayerType = (EffectLayerBtType)EditorGUILayout.EnumPopup(this.NodeVo.BulletEffectLayerType);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("子弹速度:", GUILayout.Width(80));
            this.NodeVo.Speed = EditorGUILayout.FloatField("", this.NodeVo.Speed);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("子弹比例:", GUILayout.Width(80));
            this.NodeVo.BulletEffectScale = EditorGUILayout.FloatField("", this.NodeVo.BulletEffectScale);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("子弹长度:", GUILayout.Width(80));
            this.NodeVo.BulletEffectLenth = EditorGUILayout.FloatField("", this.NodeVo.BulletEffectLenth);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("播放速率:", GUILayout.Width(80));
            this.NodeVo.BulletSpeedRate = EditorGUILayout.FloatField("", this.NodeVo.BulletSpeedRate);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("起始偏移相对:", GUILayout.Width(80));
            this.NodeVo.BulletStartFaceTargetType = (BulletFaceTargetBtType)EditorGUILayout.EnumPopup(this.NodeVo.BulletStartFaceTargetType);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("起始偏移:", GUILayout.Width(80));
            this.NodeVo.BulletStartOffset = EditorGUILayout.Vector3Field("", this.NodeVo.BulletStartOffset);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("结束偏移相对:", GUILayout.Width(80));
            this.NodeVo.BulletEndFaceTargetType = (BulletFaceTargetBtType)EditorGUILayout.EnumPopup(this.NodeVo.BulletEndFaceTargetType);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("结束偏移:", GUILayout.Width(80));
            this.NodeVo.BulletEndOffset = EditorGUILayout.Vector3Field("", this.NodeVo.BulletEndOffset);
            GUILayout.EndHorizontal();



            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("缓动类型:", GUILayout.Width(80));
            this.NodeVo.Ease = (EaseType)EditorGUILayout.EnumPopup(this.NodeVo.Ease);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("抛物线:", GUILayout.Width(80));
            this.NodeVo.IsParabola = EditorGUILayout.Toggle(this.NodeVo.IsParabola);
            GUILayout.EndHorizontal();
            if (this.NodeVo.IsParabola)
            {
                GUILayout.BeginHorizontal();
                EditorGUILayout.LabelField("抛物线高:", GUILayout.Width(80));
                this.NodeVo.ParabolaHeight = EditorGUILayout.FloatField("", this.NodeVo.ParabolaHeight);
                GUILayout.EndHorizontal();
            }

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("曲线运动:", GUILayout.Width(80));
            this.NodeVo.IsBezier = EditorGUILayout.Toggle(this.NodeVo.IsBezier);
            GUILayout.EndHorizontal();
            if (this.NodeVo.IsBezier)
            {
                GUILayout.BeginHorizontal();
                EditorGUILayout.LabelField("曲线偏移:", GUILayout.Width(80));
                this.NodeVo.BezierOffset = EditorGUILayout.Vector3Field("", this.NodeVo.BezierOffset);
                GUILayout.EndHorizontal();

                GUILayout.BeginHorizontal();
                EditorGUILayout.LabelField("曲线随机:", GUILayout.Width(80));
                this.NodeVo.IsRandomBezier = EditorGUILayout.Toggle(this.NodeVo.IsRandomBezier);
                GUILayout.EndHorizontal();

                if (this.NodeVo.IsRandomBezier)
                {
                    GUILayout.BeginHorizontal();
                    EditorGUILayout.LabelField("曲线随机范围:", GUILayout.Width(80));
                    this.NodeVo.BezierRandomOffset = EditorGUILayout.Vector3Field("", this.NodeVo.BezierRandomOffset);
                    GUILayout.EndHorizontal();
                }
            }

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("子弹音效:", GUILayout.Width(80));
            this.NodeVo.BulletSound = EditorGUILayout.TextField("", this.NodeVo.BulletSound);
            GUILayout.EndHorizontal();

            GUILayout.Space(10);
            GUILayout.Label("击中特效:", BehaviorTreeEditorStyles.preLabel);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("特效资源:", GUILayout.Width(80));
            this.NodeVo.EffectPath = EditorGUILayout.TextField("", this.NodeVo.EffectPath);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("特效层级:", GUILayout.Width(80));
            this.NodeVo.EffectLayerType = (EffectLayerBtType)EditorGUILayout.EnumPopup(this.NodeVo.EffectLayerType);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("特效偏移:", GUILayout.Width(80));
            this.NodeVo.EffectOffset = EditorGUILayout.Vector3Field("", this.NodeVo.EffectOffset);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("旋转角度:", GUILayout.Width(80));
            this.NodeVo.Rotate = EditorGUILayout.FloatField("", this.NodeVo.Rotate);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("特效比例:", GUILayout.Width(80));
            this.NodeVo.Scale = EditorGUILayout.FloatField("", this.NodeVo.Scale);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("水平翻转:", GUILayout.Width(80));
            this.NodeVo.FlipX = EditorGUILayout.Toggle(this.NodeVo.FlipX);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("垂直翻转:", GUILayout.Width(80));
            this.NodeVo.FlipY = EditorGUILayout.Toggle(this.NodeVo.FlipY);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("播放速率:", GUILayout.Width(80));
            this.NodeVo.SpeedRate = EditorGUILayout.FloatField("", this.NodeVo.SpeedRate);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("击中音效:", GUILayout.Width(80));
            this.NodeVo.Sound = EditorGUILayout.TextField("", this.NodeVo.Sound);
            GUILayout.EndHorizontal();

            GUILayout.Space(10);
            GUILayout.Label("震动:", BehaviorTreeEditorStyles.preLabel);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("触发震动:", GUILayout.Width(60));
            this.NodeVo.IsTriggerShake = EditorGUILayout.Toggle(this.NodeVo.IsTriggerShake);
            GUILayout.EndHorizontal();

            if (this.NodeVo.IsTriggerShake)
            {
                GUILayout.BeginHorizontal();
                EditorGUILayout.LabelField("震动幅度(px):", GUILayout.Width(60));
                this.NodeVo.ShakeRange = EditorGUILayout.FloatField("", this.NodeVo.ShakeRange);
                GUILayout.EndHorizontal();

                GUILayout.BeginHorizontal();
                EditorGUILayout.LabelField("震动次数:", GUILayout.Width(60));
                this.NodeVo.ShakeCount = EditorGUILayout.IntField("", this.NodeVo.ShakeCount);
                GUILayout.EndHorizontal();

                GUILayout.BeginHorizontal();
                EditorGUILayout.LabelField("震动衰减:", GUILayout.Width(60));
                this.NodeVo.ShakeDecay = (int)EditorGUILayout.Slider((int)this.NodeVo.ShakeDecay, 1, 3);
                GUILayout.EndHorizontal();

                GUILayout.BeginHorizontal();
                EditorGUILayout.LabelField("震动时间(秒):", GUILayout.Width(60));
                this.NodeVo.ShakeDuration = EditorGUILayout.FloatField("", this.NodeVo.ShakeDuration);
                GUILayout.EndHorizontal();
            }

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("触发击退:", GUILayout.Width(60));
            this.NodeVo.IsHitback = EditorGUILayout.Toggle(this.NodeVo.IsHitback);
            GUILayout.EndHorizontal();

            if (this.NodeVo.IsHitback)
            {
                GUILayout.BeginHorizontal();
                EditorGUILayout.LabelField("击退时间:", GUILayout.Width(60));
                this.NodeVo.HitbackTime = EditorGUILayout.FloatField("", this.NodeVo.HitbackTime);
                GUILayout.EndHorizontal();

                GUILayout.BeginHorizontal();
                EditorGUILayout.LabelField("击退等待时间:", GUILayout.Width(60));
                this.NodeVo.HitbackDelayTime = EditorGUILayout.FloatField("", this.NodeVo.HitbackDelayTime);
                GUILayout.EndHorizontal();

                GUILayout.BeginHorizontal();
                EditorGUILayout.LabelField("击退回来时间:", GUILayout.Width(60));
                this.NodeVo.HitbackBackTime = EditorGUILayout.FloatField("", this.NodeVo.HitbackBackTime);
                GUILayout.EndHorizontal();

                GUILayout.BeginHorizontal();
                EditorGUILayout.LabelField("击退距离:", GUILayout.Width(60));
                this.NodeVo.HitbackDistance = EditorGUILayout.IntField("", this.NodeVo.HitbackDistance);
                GUILayout.EndHorizontal();
            }

            GUILayout.Space(10);
            GUILayout.Label("其他:", BehaviorTreeEditorStyles.preLabel);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("持续时间(秒):", GUILayout.Width(80));
            this.NodeVo.Duration = EditorGUILayout.FloatField("", this.NodeVo.Duration);
            GUILayout.EndHorizontal();

            //基类有BeginScroll，这里需要补EndScrollView
            EditorGUILayout.EndScrollView();

            this.NameAdds = "\n" + this.NodeVo.AffectId;
        }

        public override BaseBtNodeVo GetNodeData()
        {
            return this.NodeVo;
        }
    }
}
