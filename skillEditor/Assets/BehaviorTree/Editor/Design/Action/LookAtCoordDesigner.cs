
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(7, "看向阵位", "面向指定的阵位", (int)EditorType.Skill)]
    [Serializable]
    public class LookAtCoordDesigner : BaseActionNodeDesigner
    {
        public Coord coord = new Coord();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            EditorGUILayout.LabelField("阵营类型:", GUILayout.Width(60));
            coord.CoordType = (CoordType)EditorGUILayout.EnumPopup(coord.CoordType);
            EditorGUILayout.EndHorizontal();

            GUILayout.Space(5);

            EditorGUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("阵位[1-6]:", GUILayout.Width(70));
            coord.CoordValue = EditorGUILayout.IntSlider(coord.CoordValue, 1, 16);
            EditorGUILayout.EndHorizontal();

            GUILayout.Space(5);

            EditorGUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("偏移", GUILayout.Width(60));
            coord.Offset = EditorGUILayout.Vector3Field("", coord.Offset);
            EditorGUILayout.EndHorizontal();

            //基类有BeginScroll，这里需要补EndScrollView
            EditorGUILayout.EndScrollView();
        }

        public override BaseBtNodeVo GetNodeData()
        {
            LookAtCoordVo vo = new LookAtCoordVo();
            vo.Id = this.Id;
            // vo.Name = this.Name;

            vo.coord = coord;

            return vo;
        }

    }
}
